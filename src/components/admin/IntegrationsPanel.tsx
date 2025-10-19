import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Github,
  GitBranch,
  Upload,
  X,
  Loader2,
  Check,
  ExternalLink,
} from 'lucide-react';
import { useIntegrations } from '@/hooks/useIntegrations';
import { GitHubIntegration } from '@/services/integrations/github';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface IntegrationsPanelProps {
  onClose?: () => void;
}

export const IntegrationsPanel = ({ onClose }: IntegrationsPanelProps) => {
  const { statuses, connect, disconnect, getProvider, refresh } = useIntegrations();
  const [showGitHubDialog, setShowGitHubDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="h-full flex flex-col bg-card border-l border-border">
      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h2 className="font-semibold text-card-foreground">Integrations</h2>
        {onClose && (
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Integrations List */}
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-3">
          {/* GitHub */}
          <Card className="p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Github className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-sm">GitHub</h3>
                  <p className="text-xs text-muted-foreground">
                    {statuses.github?.connected
                      ? `Connected as ${statuses.github.details?.user || 'user'}`
                      : 'Connect your GitHub account'}
                  </p>
                </div>
              </div>
              <Badge
                variant={statuses.github?.connected ? 'default' : 'secondary'}
                className="text-xs"
              >
                {statuses.github?.connected ? (
                  <>
                    <Check className="h-3 w-3 mr-1" />
                    Connected
                  </>
                ) : (
                  'Not connected'
                )}
              </Badge>
            </div>

            {statuses.github?.connected && statuses.github.details?.repo && (
              <div className="mb-3 p-2 bg-muted rounded-md">
                <div className="flex items-center gap-2 text-xs">
                  <GitBranch className="h-3 w-3" />
                  <span className="font-mono">{statuses.github.details.repo}</span>
                  {statuses.github.details.branch && (
                    <>
                      <span className="text-muted-foreground">/</span>
                      <span className="text-primary">{statuses.github.details.branch}</span>
                    </>
                  )}
                </div>
              </div>
            )}

            <div className="flex gap-2">
              {statuses.github?.connected ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => setShowGitHubDialog(true)}
                  >
                    <Upload className="h-3 w-3 mr-2" />
                    Push Changes
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => disconnect('github')}
                  >
                    Disconnect
                  </Button>
                </>
              ) : (
                <Button
                  size="sm"
                  className="w-full"
                  onClick={() => connect('github')}
                >
                  Connect GitHub
                </Button>
              )}
            </div>
          </Card>

          {/* Other Integrations - Stubs */}
          {['gitlab', 'bitbucket', 'vercel'].map((id) => (
            <Card key={id} className="p-4 opacity-60">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                    <ExternalLink className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <h3 className="font-medium text-sm capitalize">{id}</h3>
                    <p className="text-xs text-muted-foreground">Coming soon</p>
                  </div>
                </div>
                <Badge variant="secondary" className="text-xs">
                  Coming soon
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      </ScrollArea>

      {/* GitHub Actions Dialog */}
      <GitHubActionsDialog
        open={showGitHubDialog}
        onOpenChange={setShowGitHubDialog}
        githubProvider={getProvider('github') as GitHubIntegration | undefined}
        onRefresh={refresh}
      />
    </div>
  );
};

interface GitHubActionsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  githubProvider?: GitHubIntegration;
  onRefresh: () => void;
}

function GitHubActionsDialog({
  open,
  onOpenChange,
  githubProvider,
  onRefresh,
}: GitHubActionsDialogProps) {
  const [repos, setRepos] = useState<any[]>([]);
  const [selectedRepo, setSelectedRepo] = useState('');
  const [branchName, setBranchName] = useState('');
  const [commitMessage, setCommitMessage] = useState('');
  const [prTitle, setPrTitle] = useState('');
  const [prBody, setPrBody] = useState('');
  const [step, setStep] = useState<'repo' | 'branch' | 'commit' | 'pr'>('repo');
  const [isLoading, setIsLoading] = useState(false);
  const [prUrl, setPrUrl] = useState('');

  const loadRepos = async () => {
    if (!githubProvider) return;
    setIsLoading(true);
    try {
      const repoList = await githubProvider.listRepos();
      setRepos(repoList);
    } catch (error) {
      toast({
        title: 'Failed to load repositories',
        description: error instanceof Error ? error.message : 'Unknown error',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateBranch = async () => {
    if (!githubProvider || !selectedRepo || !branchName) return;
    setIsLoading(true);
    try {
      await githubProvider.createBranch(selectedRepo, branchName);
      githubProvider.selectRepo(selectedRepo, branchName);
      onRefresh();
      setStep('commit');
    } catch (error) {
      toast({
        title: 'Failed to create branch',
        description: error instanceof Error ? error.message : 'Unknown error',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCommit = async () => {
    if (!githubProvider || !selectedRepo || !branchName || !commitMessage) return;
    setIsLoading(true);
    try {
      // Demo: commit a sample file
      await githubProvider.commitFiles({
        repo: selectedRepo,
        branch: branchName,
        files: [
          {
            path: 'lovable-export.json',
            content: JSON.stringify({ message: 'Exported from Lovable' }, null, 2),
          },
        ],
        message: commitMessage,
      });
      setStep('pr');
    } catch (error) {
      toast({
        title: 'Failed to commit',
        description: error instanceof Error ? error.message : 'Unknown error',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreatePR = async () => {
    if (!githubProvider || !selectedRepo || !branchName || !prTitle) return;
    setIsLoading(true);
    try {
      const result = await githubProvider.createPR({
        repo: selectedRepo,
        title: prTitle,
        body: prBody || 'Changes exported from Lovable',
        head: branchName,
        base: 'main',
      });
      setPrUrl(result.url);
      toast({
        title: 'Pull request created',
        description: `PR #${result.number} created successfully`,
      });
    } catch (error) {
      toast({
        title: 'Failed to create PR',
        description: error instanceof Error ? error.message : 'Unknown error',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenChange = (open: boolean) => {
    if (open) {
      loadRepos();
      setStep('repo');
      setSelectedRepo('');
      setBranchName('');
      setCommitMessage('');
      setPrTitle('');
      setPrBody('');
      setPrUrl('');
    }
    onOpenChange(open);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Push to GitHub</DialogTitle>
          <DialogDescription>
            Create a branch, commit changes, and open a pull request.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Step indicators */}
          <div className="flex items-center gap-2 mb-4">
            {['repo', 'branch', 'commit', 'pr'].map((s, i) => (
              <div key={s} className="flex items-center flex-1">
                <div
                  className={cn(
                    'h-8 w-8 rounded-full flex items-center justify-center text-xs font-medium',
                    step === s
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  )}
                >
                  {i + 1}
                </div>
                {i < 3 && <div className="flex-1 h-0.5 bg-muted mx-2" />}
              </div>
            ))}
          </div>

          {/* Step content */}
          {step === 'repo' && (
            <div className="space-y-3">
              <Label>Select Repository</Label>
              {isLoading ? (
                <div className="text-center py-8">
                  <Loader2 className="h-6 w-6 animate-spin mx-auto" />
                </div>
              ) : (
                <ScrollArea className="h-48 border rounded-md p-2">
                  {repos.map((repo) => (
                    <div
                      key={repo.id}
                      className={cn(
                        'p-2 rounded-md cursor-pointer transition-smooth hover:bg-accent',
                        selectedRepo === repo.full_name && 'bg-accent'
                      )}
                      onClick={() => setSelectedRepo(repo.full_name)}
                    >
                      <div className="font-medium text-sm">{repo.name}</div>
                      <div className="text-xs text-muted-foreground">{repo.full_name}</div>
                    </div>
                  ))}
                </ScrollArea>
              )}
            </div>
          )}

          {step === 'branch' && (
            <div className="space-y-3">
              <div>
                <Label htmlFor="branch-name">Branch Name</Label>
                <Input
                  id="branch-name"
                  value={branchName}
                  onChange={(e) => setBranchName(e.target.value)}
                  placeholder="feature/my-changes"
                />
              </div>
            </div>
          )}

          {step === 'commit' && (
            <div className="space-y-3">
              <div>
                <Label htmlFor="commit-message">Commit Message</Label>
                <Textarea
                  id="commit-message"
                  value={commitMessage}
                  onChange={(e) => setCommitMessage(e.target.value)}
                  placeholder="Add new features from Lovable"
                  rows={3}
                />
              </div>
            </div>
          )}

          {step === 'pr' && !prUrl && (
            <div className="space-y-3">
              <div>
                <Label htmlFor="pr-title">Pull Request Title</Label>
                <Input
                  id="pr-title"
                  value={prTitle}
                  onChange={(e) => setPrTitle(e.target.value)}
                  placeholder="Add new features"
                />
              </div>
              <div>
                <Label htmlFor="pr-body">Description (optional)</Label>
                <Textarea
                  id="pr-body"
                  value={prBody}
                  onChange={(e) => setPrBody(e.target.value)}
                  placeholder="Describe your changes..."
                  rows={4}
                />
              </div>
            </div>
          )}

          {prUrl && (
            <div className="text-center py-4 space-y-4">
              <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center mx-auto">
                <Check className="h-6 w-6 text-success" />
              </div>
              <div>
                <h3 className="font-medium mb-1">Pull Request Created!</h3>
                <p className="text-sm text-muted-foreground">
                  Your changes have been pushed to GitHub
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => window.open(prUrl, '_blank')}
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                View Pull Request
              </Button>
            </div>
          )}
        </div>

        {!prUrl && (
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                if (step === 'repo') {
                  onOpenChange(false);
                } else if (step === 'branch') {
                  setStep('repo');
                } else if (step === 'commit') {
                  setStep('branch');
                } else if (step === 'pr') {
                  setStep('commit');
                }
              }}
            >
              {step === 'repo' ? 'Cancel' : 'Back'}
            </Button>
            <Button
              onClick={() => {
                if (step === 'repo') {
                  setStep('branch');
                } else if (step === 'branch') {
                  handleCreateBranch();
                } else if (step === 'commit') {
                  handleCommit();
                } else if (step === 'pr') {
                  handleCreatePR();
                }
              }}
              disabled={
                isLoading ||
                (step === 'repo' && !selectedRepo) ||
                (step === 'branch' && !branchName) ||
                (step === 'commit' && !commitMessage) ||
                (step === 'pr' && !prTitle)
              }
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : step === 'pr' ? (
                'Create PR'
              ) : (
                'Next'
              )}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
