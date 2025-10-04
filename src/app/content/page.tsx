'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Sparkles, 
  FileText, 
  Code, 
  Image,
  Download,
  Copy,
  RefreshCw,
  Wand2,
  PenTool,
  MessageSquare,
  BarChart3,
  Globe,
  Zap
} from 'lucide-react'

export default function ContentPage() {
  const [contentType, setContentType] = useState('blog')
  const [prompt, setPrompt] = useState('')
  const [generatedContent, setGeneratedContent] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const contentTypes = [
    {
      id: 'blog',
      name: 'Blog Posts',
      icon: FileText,
      description: 'Engaging blog content on any topic',
      features: ['SEO Optimized', 'Multiple Tones', 'Various Lengths']
    },
    {
      id: 'code',
      name: 'Code Generation',
      icon: Code,
      description: 'Generate clean, efficient code',
      features: ['Multiple Languages', 'Best Practices', 'Documentation']
    },
    {
      id: 'social',
      name: 'Social Media',
      icon: MessageSquare,
      description: 'Engaging social media content',
      features: ['Platform Specific', 'Hashtags', 'Emojis']
    },
    {
      id: 'marketing',
      name: 'Marketing Copy',
      icon: BarChart3,
      description: 'Persuasive marketing content',
      features: ['Call-to-Action', 'A/B Testing', 'Conversion Focused']
    }
  ]

  const examples = [
    'Write a blog post about the future of AI',
    'Generate a Python function for data analysis',
    'Create a social media post about productivity',
    'Write marketing copy for a new app launch'
  ]

  const handleGenerate = async () => {
    if (!prompt.trim()) return
    
    setIsGenerating(true)
    try {
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          type: contentType,
          prompt: prompt 
        }),
      })
      
      const data = await response.json()
      setGeneratedContent(data.content || 'Content generated successfully!')
    } catch (error) {
      setGeneratedContent('Failed to generate content. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const currentType = contentTypes.find(t => t.id === contentType)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Sparkles className="h-8 w-8 text-blue-600" />
              AI Content Generation
            </h1>
            <p className="text-muted-foreground">Create high-quality content with advanced AI</p>
          </div>
          <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
            <Wand2 className="w-3 h-3 mr-1" />
            AI Powered
          </Badge>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Content Generated</p>
                  <p className="text-2xl font-bold">125K+</p>
                </div>
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg Quality Score</p>
                  <p className="text-2xl font-bold">4.8/5</p>
                </div>
                <Zap className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Generation Speed</p>
                  <p className="text-2xl font-bold">2.3s</p>
                </div>
                <Globe className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Languages</p>
                  <p className="text-2xl font-bold">50+</p>
                </div>
                <MessageSquare className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Content Types */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Content Types</CardTitle>
                <CardDescription>Choose what to generate</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                {contentTypes.map((type) => (
                  <div
                    key={type.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                      contentType === type.id
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-border hover:border-blue-300'
                    }`}
                    onClick={() => setContentType(type.id)}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <type.icon className="h-5 w-5 text-blue-600" />
                      <span className="font-medium">{type.name}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{type.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {type.features.map((feature, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Examples */}
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-sm">Example Prompts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {examples.map((example, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => setPrompt(example)}
                      className="w-full text-xs h-auto p-2 justify-start text-left"
                    >
                      {example}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Generator */}
          <div className="lg:col-span-2 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PenTool className="h-5 w-5" />
                  Content Generator - {currentType?.name}
                </CardTitle>
                <CardDescription>
                  Describe what you want to generate
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Your Prompt</label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe the content you want to generate..."
                    className="w-full h-32 p-3 border rounded-lg resize-none"
                  />
                </div>
                <Button 
                  onClick={handleGenerate} 
                  disabled={isGenerating || !prompt.trim()}
                  className="w-full"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-4 h-4 mr-2" />
                      Generate Content
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Generated Content */}
            {generatedContent && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Generated Content</CardTitle>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyToClipboard(generatedContent)}
                      >
                        <Copy className="w-3 h-3 mr-1" />
                        Copy
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                      >
                        <Download className="w-3 h-3 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-muted rounded-lg">
                    <pre className="whitespace-pre-wrap text-sm">{generatedContent}</pre>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Features */}
            <Card>
              <CardHeader>
                <CardTitle>AI Features</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="quality" className="space-y-4">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="quality">Quality</TabsTrigger>
                    <TabsTrigger value="customization">Customization</TabsTrigger>
                    <TabsTrigger value="optimization">Optimization</TabsTrigger>
                  </TabsList>

                  <TabsContent value="quality">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-blue-500" />
                        <span className="text-sm">Natural Language Processing</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-blue-500" />
                        <span className="text-sm">Context Understanding</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-blue-500" />
                        <span className="text-sm">Coherent Structure</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-blue-500" />
                        <span className="text-sm">Grammar & Style</span>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="customization">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <PenTool className="w-4 h-4 text-purple-500" />
                        <span className="text-sm">Tone Adjustment</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <PenTool className="w-4 h-4 text-purple-500" />
                        <span className="text-sm">Length Control</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <PenTool className="w-4 h-4 text-purple-500" />
                        <span className="text-sm">Format Options</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <PenTool className="w-4 h-4 text-purple-500" />
                        <span className="text-sm">Style Templates</span>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="optimization">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm">SEO Optimization</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm">Readability Score</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm">Keyword Integration</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm">Performance Metrics</span>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}