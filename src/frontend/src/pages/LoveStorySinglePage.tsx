import { useState, useEffect } from 'react';
import { PhotoGallery } from '../components/gallery/PhotoGallery';
import { SelectPhotosFromComputerControl } from '../components/gallery/SelectPhotosFromComputerControl';
import { Heart, Loader2 } from 'lucide-react';
import { useEditableLoveStoryContent } from '../hooks/useEditableLoveStoryContent';
import { usePublishedLoveStoryContent } from '../hooks/usePublishedLoveStoryContent';
import { EditToolbar } from '../components/editing/EditToolbar';
import { LoveStoryEditPanel } from '../components/editing/LoveStoryEditPanel';
import { processImageFiles } from '../utils/localImagePersistence';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle, CheckCircle } from 'lucide-react';
import { useActor } from '../hooks/useActor';
import { type LoveStoryContent } from '../content/loveStoryContent';
import { loveStoryContent } from '../content/loveStoryContent';

export function LoveStorySinglePage() {
  const {
    content,
    isEditMode,
    setIsEditMode,
    saveContent,
    saveDraft,
    setContentInMemory,
    loadDraft,
    discardDraft,
    resetToDefaults,
    hasEdits,
    hasDraft,
  } = useEditableLoveStoryContent();

  const { 
    publishedContent, 
    isLoading: isLoadingPublished,
    isFetching: isFetchingPublished,
    isSuccess: isPublishedSuccess,
    refetch: refetchPublished 
  } = usePublishedLoveStoryContent();
  
  const { actor } = useActor();

  const [isUploading, setIsUploading] = useState(false);
  const [uploadErrors, setUploadErrors] = useState<string[]>([]);
  const [isSavingDraft, setIsSavingDraft] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [hasLoadedPublished, setHasLoadedPublished] = useState(false);

  // Always load published content on mount (regardless of draft existence)
  useEffect(() => {
    // Only load published content once when query has succeeded
    if (isPublishedSuccess && !hasLoadedPublished) {
      if (publishedContent) {
        try {
          const parsed: LoveStoryContent = JSON.parse(publishedContent);
          // Validate structure before applying
          if (parsed && typeof parsed === 'object' && parsed.hero && parsed.ourStory) {
            setContentInMemory(parsed);
          } else {
            // Invalid published content, fall back to defaults
            setContentInMemory(loveStoryContent);
          }
        } catch (error) {
          console.error('Failed to parse published content:', error);
          // Keep default content from loveStoryContent.ts
          setContentInMemory(loveStoryContent);
        }
      } else {
        // No published content, use defaults
        setContentInMemory(loveStoryContent);
      }
      setHasLoadedPublished(true);
    }
  }, [publishedContent, isPublishedSuccess, hasLoadedPublished, setContentInMemory]);

  const { hero, ourStory, timeline, gallery, closingNote } = content;

  const handleFilesSelected = async (files: File[]) => {
    setIsUploading(true);
    setUploadErrors([]);

    try {
      const { items: newItems, errors } = await processImageFiles(files);

      if (errors.length > 0) {
        setUploadErrors(errors);
      }

      if (newItems.length > 0) {
        // Add new items to the gallery
        const updatedContent = {
          ...content,
          gallery: {
            ...content.gallery,
            items: [...content.gallery.items, ...newItems]
          }
        };

        // Save to localStorage
        const result = saveContent(updatedContent);
        
        if (!result.success) {
          setUploadErrors(prev => [...prev, result.error!]);
        }
      }
    } catch (error) {
      setUploadErrors(['An unexpected error occurred. Please try again.']);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSaveDraft = () => {
    setIsSavingDraft(true);
    setFeedbackMessage(null);

    const result = saveDraft();
    
    if (result.success) {
      setFeedbackMessage({ type: 'success', text: 'Draft saved successfully.' });
    } else {
      setFeedbackMessage({ type: 'error', text: result.error || 'Failed to save draft.' });
    }

    setIsSavingDraft(false);

    // Clear feedback after 3 seconds
    setTimeout(() => setFeedbackMessage(null), 3000);
  };

  const handleLoadDraft = () => {
    setFeedbackMessage(null);

    const result = loadDraft();
    
    if (result.success) {
      setFeedbackMessage({ type: 'success', text: 'Draft loaded successfully.' });
    } else {
      setFeedbackMessage({ type: 'error', text: result.error || 'Failed to load draft.' });
    }

    // Clear feedback after 3 seconds
    setTimeout(() => setFeedbackMessage(null), 3000);
  };

  const handleDiscardDraft = () => {
    setFeedbackMessage(null);

    const result = discardDraft();
    
    if (result.success) {
      setFeedbackMessage({ type: 'success', text: 'Draft discarded successfully.' });
    } else {
      setFeedbackMessage({ type: 'error', text: result.error || 'Failed to discard draft.' });
    }

    // Clear feedback after 3 seconds
    setTimeout(() => setFeedbackMessage(null), 3000);
  };

  const handlePublish = async () => {
    if (!actor) {
      setFeedbackMessage({ type: 'error', text: 'Unable to connect to backend. Please try again.' });
      return;
    }

    setIsPublishing(true);
    setFeedbackMessage(null);

    try {
      // Serialize current content
      const serialized = JSON.stringify(content);
      
      // Save to backend
      await actor.savePublishedContent(serialized);
      
      // Refetch to confirm published content is stored
      const refetchResult = await refetchPublished();
      
      // Verify the published content is non-null
      if (refetchResult.data) {
        // Clear the local draft after successful publish
        const discardResult = discardDraft();
        
        if (discardResult.success) {
          setFeedbackMessage({ type: 'success', text: 'Published successfully. Local draft cleared.' });
        } else {
          setFeedbackMessage({ type: 'success', text: 'Published successfully.' });
        }
      } else {
        // Published but readback returned null - still show success but log warning
        console.warn('Published content saved but readback returned null');
        setFeedbackMessage({ type: 'success', text: 'Published successfully.' });
      }
    } catch (error) {
      console.error('Publish error:', error);
      
      // Provide user-friendly error messages
      if (error instanceof Error) {
        setFeedbackMessage({ type: 'error', text: error.message });
      } else {
        setFeedbackMessage({ type: 'error', text: 'Failed to publish. Please try again.' });
      }
    } finally {
      setIsPublishing(false);
      
      // Clear feedback after 5 seconds
      setTimeout(() => setFeedbackMessage(null), 5000);
    }
  };

  // Show loading state while published content is being fetched
  const shouldShowLoading = isLoadingPublished && !hasLoadedPublished;

  if (shouldShowLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
          <p className="text-lg text-muted-foreground font-body">Loading your love story...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Edit Toolbar */}
      <EditToolbar
        isEditMode={isEditMode}
        onToggleEditMode={() => setIsEditMode(!isEditMode)}
        onReset={resetToDefaults}
        hasEdits={hasEdits}
        hasDraft={hasDraft}
        onSaveDraft={handleSaveDraft}
        onPublish={handlePublish}
        onLoadDraft={handleLoadDraft}
        onDiscardDraft={handleDiscardDraft}
        isSavingDraft={isSavingDraft}
        isPublishing={isPublishing}
      />

      {/* Edit Panel */}
      {isEditMode && (
        <LoveStoryEditPanel
          content={content}
          onSave={saveContent}
        />
      )}

      {/* Feedback Messages */}
      {feedbackMessage && (
        <div className="fixed top-20 right-4 z-50 max-w-md">
          <Alert variant={feedbackMessage.type === 'error' ? 'destructive' : 'default'}>
            {feedbackMessage.type === 'success' ? (
              <CheckCircle className="h-4 w-4" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            <AlertDescription>{feedbackMessage.text}</AlertDescription>
          </Alert>
        </div>
      )}

      {/* Main Content - shift right when edit panel is open */}
      <div className={`transition-all duration-300 ${isEditMode ? 'ml-96' : 'ml-0'}`}>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="/assets/generated/love-hero-bg.dim_1920x1080.png"
              alt="Hero background"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/70 to-background"></div>
          </div>

          {/* Decorative Corner Flourish */}
          <img
            src="/assets/generated/corner-flourish.dim_512x512.png"
            alt=""
            className="absolute top-8 left-8 w-24 h-24 opacity-30 hidden md:block"
            aria-hidden="true"
          />
          <img
            src="/assets/generated/corner-flourish.dim_512x512.png"
            alt=""
            className="absolute top-8 right-8 w-24 h-24 opacity-30 transform scale-x-[-1] hidden md:block"
            aria-hidden="true"
          />

          {/* Hero Content */}
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in">
            <img
              src="/assets/generated/love-monogram.dim_512x512.png"
              alt="Love monogram"
              className="w-20 h-20 mx-auto mb-6 opacity-90"
            />
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground mb-4 text-balance">
              {hero.title}
            </h1>
            <p className="text-2xl md:text-3xl font-serif text-primary mb-8">
              {hero.subtitle}
            </p>
            <p className="text-lg md:text-xl font-body text-muted-foreground max-w-2xl mx-auto text-balance">
              {hero.dedication}
            </p>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-20 md:py-32 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-12 text-foreground">
              {ourStory.title}
            </h2>
            <div className="space-y-6">
              {ourStory.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-lg md:text-xl font-body leading-relaxed text-foreground/90 text-center md:text-left"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-20 md:py-32 px-4 bg-muted/30">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-16 text-foreground">
              {timeline.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {timeline.entries.map((entry, index) => (
                <div
                  key={index}
                  className="relative bg-card rounded-2xl p-8 shadow-soft hover:shadow-romantic transition-shadow duration-300"
                >
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-soft">
                    <Heart className="w-6 h-6 text-primary-foreground fill-current" />
                  </div>
                  <div className="space-y-3">
                    <p className="text-sm font-sans uppercase tracking-wider text-primary font-medium">
                      {entry.date}
                    </p>
                    <h3 className="text-2xl font-serif font-semibold text-foreground">
                      {entry.title}
                    </h3>
                    <p className="text-base font-body text-muted-foreground leading-relaxed">
                      {entry.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section className="py-20 md:py-32 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-center mb-8 text-foreground">
              {gallery.title}
            </h2>
            
            {/* Upload Control */}
            <div className="flex justify-center mb-8">
              <SelectPhotosFromComputerControl
                onFilesSelected={handleFilesSelected}
                disabled={isUploading}
              />
            </div>

            {/* Error Messages */}
            {uploadErrors.length > 0 && (
              <div className="mb-8 space-y-2">
                {uploadErrors.map((error, index) => (
                  <Alert key={index} variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                ))}
              </div>
            )}

            {/* Gallery Grid */}
            <PhotoGallery items={gallery.items} />
          </div>
        </section>

        {/* Closing Note Section */}
        <section className="py-20 md:py-32 px-4 bg-gradient-to-b from-background to-muted/30">
          <div className="max-w-3xl mx-auto text-center">
            <Heart className="w-16 h-16 mx-auto mb-8 text-primary fill-current opacity-80" />
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 text-foreground">
              {closingNote.title}
            </h2>
            <p className="text-lg md:text-xl font-body leading-relaxed text-foreground/90 mb-8">
              {closingNote.message}
            </p>
            <p className="text-2xl font-serif italic text-primary">
              {closingNote.signature}
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-4 border-t border-border/50">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-sm text-muted-foreground font-sans">
              © {new Date().getFullYear()} · Built with{' '}
              <Heart className="inline w-4 h-4 text-primary fill-current" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'love-story-site'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
