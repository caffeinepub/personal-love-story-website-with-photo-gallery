import { Button } from '@/components/ui/button';
import { Edit3, RotateCcw, Save, Upload } from 'lucide-react';
import { EditHelpDialog } from './EditHelpDialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface EditToolbarProps {
  isEditMode: boolean;
  onToggleEditMode: () => void;
  onReset: () => void;
  hasEdits: boolean;
  onSaveDraft?: () => void;
  onPublish?: () => void;
  isSavingDraft?: boolean;
  isPublishing?: boolean;
}

export function EditToolbar({ 
  isEditMode, 
  onToggleEditMode, 
  onReset, 
  hasEdits,
  onSaveDraft,
  onPublish,
  isSavingDraft = false,
  isPublishing = false,
}: EditToolbarProps) {
  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-card/95 backdrop-blur-sm border border-border rounded-xl shadow-lg p-2">
      <Button
        variant={isEditMode ? 'default' : 'outline'}
        size="sm"
        onClick={onToggleEditMode}
        className="gap-2"
      >
        <Edit3 className="w-4 h-4" />
        {isEditMode ? 'Exit Edit Mode' : 'Edit Mode'}
      </Button>

      {onSaveDraft && (
        <Button
          variant="outline"
          size="sm"
          onClick={onSaveDraft}
          disabled={isSavingDraft}
          className="gap-2"
        >
          <Save className="w-4 h-4" />
          {isSavingDraft ? 'Saving...' : 'Save Draft'}
        </Button>
      )}

      {onPublish && (
        <Button
          variant="default"
          size="sm"
          onClick={onPublish}
          disabled={isPublishing}
          className="gap-2"
        >
          <Upload className="w-4 h-4" />
          {isPublishing ? 'Publishing...' : 'Publish'}
        </Button>
      )}

      {hasEdits && (
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-2" title="Reset to defaults">
              <RotateCcw className="w-4 h-4" />
              Reset
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Reset to Default Content?</AlertDialogTitle>
              <AlertDialogDescription>
                This will remove all your custom edits and restore the original content. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={onReset}>Reset</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}

      <EditHelpDialog />
    </div>
  );
}
