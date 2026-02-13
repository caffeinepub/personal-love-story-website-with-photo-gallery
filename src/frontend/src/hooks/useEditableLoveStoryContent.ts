import { useState, useEffect, useCallback } from 'react';
import { loveStoryContent, type LoveStoryContent } from '../content/loveStoryContent';

const STORAGE_KEY = 'love-story-edits';

export interface SaveResult {
  success: boolean;
  error?: string;
}

export function useEditableLoveStoryContent() {
  const [content, setContent] = useState<LoveStoryContent>(loveStoryContent);
  const [isEditMode, setIsEditMode] = useState(false);
  const [hasDraftState, setHasDraftState] = useState(false);

  // Check if draft exists in localStorage
  const checkDraftExists = useCallback(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) !== null;
    } catch {
      return false;
    }
  }, []);

  // Load saved edits from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Validate structure before applying
        if (parsed && typeof parsed === 'object' && parsed.hero && parsed.ourStory) {
          setContent(parsed);
          setHasDraftState(true);
        }
      } else {
        setHasDraftState(false);
      }
    } catch (error) {
      console.error('Failed to load saved edits:', error);
      setHasDraftState(false);
    }
  }, []);

  // Save edits to localStorage with error handling
  const saveContent = (newContent: LoveStoryContent): SaveResult => {
    try {
      const serialized = JSON.stringify(newContent);
      localStorage.setItem(STORAGE_KEY, serialized);
      setContent(newContent);
      setHasDraftState(true);
      return { success: true };
    } catch (error) {
      // Check if it's a quota exceeded error
      if (error instanceof Error && 
          (error.name === 'QuotaExceededError' || 
           error.message.includes('quota') ||
           error.message.includes('storage'))) {
        return {
          success: false,
          error: 'Storage limit reached. Your content could not be saved. Try removing some photos first.'
        };
      }
      return {
        success: false,
        error: 'Failed to save content. Please try again.'
      };
    }
  };

  // Explicit save draft - saves current content to localStorage
  const saveDraft = (): SaveResult => {
    return saveContent(content);
  };

  // Set content without saving to localStorage (for loading published content)
  const setContentInMemory = (newContent: LoveStoryContent) => {
    setContent(newContent);
    // Don't update hasDraftState - only localStorage changes should affect it
  };

  // Reset to default content
  const resetToDefaults = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setContent(loveStoryContent);
      setHasDraftState(false);
    } catch (error) {
      console.error('Failed to reset content:', error);
    }
  };

  // Check if content has been modified
  const hasEdits = () => {
    return checkDraftExists();
  };

  return {
    content,
    isEditMode,
    setIsEditMode,
    saveContent,
    saveDraft,
    setContentInMemory,
    resetToDefaults,
    hasEdits: hasEdits(),
    hasDraft: hasDraftState,
  };
}
