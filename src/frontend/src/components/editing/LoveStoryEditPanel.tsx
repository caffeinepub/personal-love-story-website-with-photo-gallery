import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Plus, Trash2 } from 'lucide-react';
import type { LoveStoryContent, TimelineEntry, GalleryItem } from '../../content/loveStoryContent';

interface LoveStoryEditPanelProps {
  content: LoveStoryContent;
  onSave: (content: LoveStoryContent) => void;
}

export function LoveStoryEditPanel({ content, onSave }: LoveStoryEditPanelProps) {
  const [editedContent, setEditedContent] = useState<LoveStoryContent>(content);

  // Update local state when content prop changes
  useEffect(() => {
    setEditedContent(content);
  }, [content]);

  // Auto-save on changes
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onSave(editedContent);
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [editedContent, onSave]);

  const updateHero = (field: keyof typeof editedContent.hero, value: string) => {
    setEditedContent(prev => ({
      ...prev,
      hero: { ...prev.hero, [field]: value }
    }));
  };

  const updateOurStory = (field: 'title', value: string) => {
    setEditedContent(prev => ({
      ...prev,
      ourStory: { ...prev.ourStory, [field]: value }
    }));
  };

  const updateParagraph = (index: number, value: string) => {
    setEditedContent(prev => ({
      ...prev,
      ourStory: {
        ...prev.ourStory,
        paragraphs: prev.ourStory.paragraphs.map((p, i) => i === index ? value : p)
      }
    }));
  };

  const addParagraph = () => {
    setEditedContent(prev => ({
      ...prev,
      ourStory: {
        ...prev.ourStory,
        paragraphs: [...prev.ourStory.paragraphs, 'New paragraph...']
      }
    }));
  };

  const removeParagraph = (index: number) => {
    setEditedContent(prev => ({
      ...prev,
      ourStory: {
        ...prev.ourStory,
        paragraphs: prev.ourStory.paragraphs.filter((_, i) => i !== index)
      }
    }));
  };

  const updateTimeline = (field: 'title', value: string) => {
    setEditedContent(prev => ({
      ...prev,
      timeline: { ...prev.timeline, [field]: value }
    }));
  };

  const updateTimelineEntry = (index: number, field: keyof TimelineEntry, value: string) => {
    setEditedContent(prev => ({
      ...prev,
      timeline: {
        ...prev.timeline,
        entries: prev.timeline.entries.map((entry, i) =>
          i === index ? { ...entry, [field]: value } : entry
        )
      }
    }));
  };

  const addTimelineEntry = () => {
    setEditedContent(prev => ({
      ...prev,
      timeline: {
        ...prev.timeline,
        entries: [...prev.timeline.entries, {
          date: 'New Date',
          title: 'New Milestone',
          description: 'Description...'
        }]
      }
    }));
  };

  const removeTimelineEntry = (index: number) => {
    setEditedContent(prev => ({
      ...prev,
      timeline: {
        ...prev.timeline,
        entries: prev.timeline.entries.filter((_, i) => i !== index)
      }
    }));
  };

  const updateGallery = (field: 'title', value: string) => {
    setEditedContent(prev => ({
      ...prev,
      gallery: { ...prev.gallery, [field]: value }
    }));
  };

  const updateGalleryItem = (index: number, field: keyof GalleryItem, value: string | boolean) => {
    setEditedContent(prev => ({
      ...prev,
      gallery: {
        ...prev.gallery,
        items: prev.gallery.items.map((item, i) =>
          i === index ? { ...item, [field]: value } : item
        )
      }
    }));
  };

  const addGalleryItem = () => {
    const newId = String(Date.now());
    setEditedContent(prev => ({
      ...prev,
      gallery: {
        ...prev.gallery,
        items: [...prev.gallery.items, {
          id: newId,
          src: 'https://images.unsplash.com/photo-1518568814500-bf0f8d125f46?w=800&q=80',
          alt: 'New image',
          caption: 'New caption',
          isLocal: false
        }]
      }
    }));
  };

  const removeGalleryItem = (index: number) => {
    setEditedContent(prev => ({
      ...prev,
      gallery: {
        ...prev.gallery,
        items: prev.gallery.items.filter((_, i) => i !== index)
      }
    }));
  };

  const updateClosingNote = (field: keyof typeof editedContent.closingNote, value: string) => {
    setEditedContent(prev => ({
      ...prev,
      closingNote: { ...prev.closingNote, [field]: value }
    }));
  };

  return (
    <div className="fixed left-0 top-0 bottom-0 w-96 bg-card border-r border-border shadow-xl z-40 overflow-hidden">
      <ScrollArea className="h-full">
        <div className="p-6 space-y-6">
          <div>
            <h2 className="text-2xl font-serif font-bold mb-2">Edit Content</h2>
            <p className="text-sm text-muted-foreground">Changes save automatically</p>
          </div>

          <Separator />

          {/* Hero Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Hero Section</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="hero-title">Title</Label>
                <Input
                  id="hero-title"
                  value={editedContent.hero.title}
                  onChange={(e) => updateHero('title', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hero-subtitle">Subtitle</Label>
                <Input
                  id="hero-subtitle"
                  value={editedContent.hero.subtitle}
                  onChange={(e) => updateHero('subtitle', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="hero-dedication">Dedication</Label>
                <Textarea
                  id="hero-dedication"
                  value={editedContent.hero.dedication}
                  onChange={(e) => updateHero('dedication', e.target.value)}
                  rows={2}
                />
              </div>
            </CardContent>
          </Card>

          {/* Our Story Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Our Story</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="story-title">Section Title</Label>
                <Input
                  id="story-title"
                  value={editedContent.ourStory.title}
                  onChange={(e) => updateOurStory('title', e.target.value)}
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Paragraphs</Label>
                  <Button size="sm" variant="outline" onClick={addParagraph}>
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                </div>
                {editedContent.ourStory.paragraphs.map((paragraph, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-muted-foreground">Paragraph {index + 1}</Label>
                      {editedContent.ourStory.paragraphs.length > 1 && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeParagraph(index)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                    <Textarea
                      value={paragraph}
                      onChange={(e) => updateParagraph(index, e.target.value)}
                      rows={3}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Timeline Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Timeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="timeline-title">Section Title</Label>
                <Input
                  id="timeline-title"
                  value={editedContent.timeline.title}
                  onChange={(e) => updateTimeline('title', e.target.value)}
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Entries</Label>
                  <Button size="sm" variant="outline" onClick={addTimelineEntry}>
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                </div>
                {editedContent.timeline.entries.map((entry, index) => (
                  <Card key={index} className="p-3 space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-muted-foreground">Entry {index + 1}</Label>
                      {editedContent.timeline.entries.length > 1 && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeTimelineEntry(index)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                    <Input
                      placeholder="Date"
                      value={entry.date}
                      onChange={(e) => updateTimelineEntry(index, 'date', e.target.value)}
                    />
                    <Input
                      placeholder="Title"
                      value={entry.title}
                      onChange={(e) => updateTimelineEntry(index, 'title', e.target.value)}
                    />
                    <Textarea
                      placeholder="Description"
                      value={entry.description}
                      onChange={(e) => updateTimelineEntry(index, 'description', e.target.value)}
                      rows={2}
                    />
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Gallery Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Gallery</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="gallery-title">Section Title</Label>
                <Input
                  id="gallery-title"
                  value={editedContent.gallery.title}
                  onChange={(e) => updateGallery('title', e.target.value)}
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Images</Label>
                  <Button size="sm" variant="outline" onClick={addGalleryItem}>
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                </div>
                {editedContent.gallery.items.map((item, index) => (
                  <Card key={item.id} className="p-3 space-y-3">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs text-muted-foreground">Image {index + 1}</Label>
                      {editedContent.gallery.items.length > 1 && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeGalleryItem(index)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs">Image URL</Label>
                      <Input
                        placeholder="https://..."
                        value={item.src}
                        onChange={(e) => updateGalleryItem(index, 'src', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs">Alt Text</Label>
                      <Input
                        placeholder="Description"
                        value={item.alt}
                        onChange={(e) => updateGalleryItem(index, 'alt', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs">Caption</Label>
                      <Input
                        placeholder="Caption (optional)"
                        value={item.caption || ''}
                        onChange={(e) => updateGalleryItem(index, 'caption', e.target.value)}
                      />
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Closing Note Section */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Closing Note</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="closing-title">Title</Label>
                <Input
                  id="closing-title"
                  value={editedContent.closingNote.title}
                  onChange={(e) => updateClosingNote('title', e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="closing-message">Message</Label>
                <Textarea
                  id="closing-message"
                  value={editedContent.closingNote.message}
                  onChange={(e) => updateClosingNote('message', e.target.value)}
                  rows={5}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="closing-signature">Signature</Label>
                <Input
                  id="closing-signature"
                  value={editedContent.closingNote.signature}
                  onChange={(e) => updateClosingNote('signature', e.target.value)}
                />
              </div>
            </CardContent>
          </Card>

          <div className="h-20" />
        </div>
      </ScrollArea>
    </div>
  );
}
