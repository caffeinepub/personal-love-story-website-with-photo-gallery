import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { HelpCircle, FileCode, Edit3 } from 'lucide-react';

export function EditHelpDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" title="Help">
          <HelpCircle className="w-5 h-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif">How to Edit Your Love Story</DialogTitle>
          <DialogDescription className="text-base">
            You have two ways to customize the writings on this page
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 mt-4">
          {/* Method 1: Edit Mode */}
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                <Edit3 className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Method 1: In-App Edit Mode</h3>
                <p className="text-muted-foreground mb-3">
                  Use the Edit Mode toggle to modify content directly in your browser. Perfect for quick changes and previewing edits.
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Click the "Edit Mode" button to start editing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Edit any text field including titles, paragraphs, timeline entries, and gallery captions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Changes are saved automatically in your browser (localStorage)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Your edits persist across page refreshes on this device</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Use "Reset to Defaults" to restore the original content</span>
                  </li>
                </ul>
                <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong>Note:</strong> Edits made in Edit Mode are stored locally in your browser and won't be shared across devices or with other visitors.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Method 2: Edit Source File */}
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 mt-1">
                <FileCode className="w-5 h-5 text-secondary" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Method 2: Edit the Source File</h3>
                <p className="text-muted-foreground mb-3">
                  For permanent changes that apply to all visitors, edit the default content file in your project.
                </p>
                <div className="space-y-3">
                  <div className="p-3 bg-muted rounded-lg font-mono text-sm">
                    frontend/src/content/loveStoryContent.ts
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Open this file in your code editor to modify the default text, timeline entries, gallery items, and all other content. After saving the file, rebuild your application to see the changes.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Changes are permanent and version-controlled</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>All visitors will see your updates</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>Requires rebuilding and redeploying the application</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
