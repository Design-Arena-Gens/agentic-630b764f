'use client'

import { useState } from 'react'

interface FormData {
  topic: string
  primaryKeyword: string
  secondaryKeywords: string
  targetAudience: string
  toneOfVoice: string
  articleLength: string
  callToAction: string
}

export default function Home() {
  const [formData, setFormData] = useState<FormData>({
    topic: '',
    primaryKeyword: '',
    secondaryKeywords: '',
    targetAudience: '',
    toneOfVoice: 'professional',
    articleLength: '1500',
    callToAction: '',
  })

  const [generatedContent, setGeneratedContent] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState('')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsGenerating(true)
    setError('')
    setGeneratedContent('')

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error('Failed to generate content')
      }

      const data = await response.json()
      setGeneratedContent(data.content)
    } catch (err) {
      setError('Failed to generate content. Please try again.')
      console.error(err)
    } finally {
      setIsGenerating(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedContent)
    alert('Content copied to clipboard!')
  }

  const downloadContent = () => {
    const blob = new Blob([generatedContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${formData.topic.replace(/\s+/g, '-').toLowerCase()}-article.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Elite Content Generator
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Transform your ideas into fully-researched, SEO-optimized, publication-ready articles
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Content Parameters
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="topic" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Topic *
                </label>
                <input
                  type="text"
                  id="topic"
                  name="topic"
                  required
                  value={formData.topic}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="e.g., The Future of Artificial Intelligence"
                />
              </div>

              <div>
                <label htmlFor="primaryKeyword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Primary Keyword *
                </label>
                <input
                  type="text"
                  id="primaryKeyword"
                  name="primaryKeyword"
                  required
                  value={formData.primaryKeyword}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="e.g., artificial intelligence"
                />
              </div>

              <div>
                <label htmlFor="secondaryKeywords" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Secondary Keywords (comma-separated)
                </label>
                <input
                  type="text"
                  id="secondaryKeywords"
                  name="secondaryKeywords"
                  value={formData.secondaryKeywords}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="e.g., machine learning, AI ethics, automation"
                />
              </div>

              <div>
                <label htmlFor="targetAudience" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Target Audience *
                </label>
                <input
                  type="text"
                  id="targetAudience"
                  name="targetAudience"
                  required
                  value={formData.targetAudience}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="e.g., tech entrepreneurs, business professionals"
                />
              </div>

              <div>
                <label htmlFor="toneOfVoice" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Tone of Voice *
                </label>
                <select
                  id="toneOfVoice"
                  name="toneOfVoice"
                  required
                  value={formData.toneOfVoice}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                >
                  <option value="professional">Professional</option>
                  <option value="conversational">Conversational</option>
                  <option value="authoritative">Authoritative</option>
                  <option value="friendly">Friendly</option>
                  <option value="educational">Educational</option>
                  <option value="persuasive">Persuasive</option>
                </select>
              </div>

              <div>
                <label htmlFor="articleLength" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Article Length (words) *
                </label>
                <select
                  id="articleLength"
                  name="articleLength"
                  required
                  value={formData.articleLength}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                >
                  <option value="800">Short (800 words)</option>
                  <option value="1500">Medium (1500 words)</option>
                  <option value="2500">Long (2500 words)</option>
                  <option value="3500">Extended (3500 words)</option>
                </select>
              </div>

              <div>
                <label htmlFor="callToAction" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Call to Action
                </label>
                <textarea
                  id="callToAction"
                  name="callToAction"
                  rows={3}
                  value={formData.callToAction}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="e.g., Subscribe to our newsletter for more insights"
                />
              </div>

              <button
                type="submit"
                disabled={isGenerating}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isGenerating ? (
                  <span className="flex items-center justify-center">
                    <span className="loading-dots flex space-x-1">
                      <span className="w-2 h-2 bg-white rounded-full"></span>
                      <span className="w-2 h-2 bg-white rounded-full"></span>
                      <span className="w-2 h-2 bg-white rounded-full"></span>
                    </span>
                    <span className="ml-3">Generating Content...</span>
                  </span>
                ) : (
                  'Generate Content'
                )}
              </button>
            </form>

            {error && (
              <div className="mt-4 p-4 bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 rounded-lg">
                {error}
              </div>
            )}
          </div>

          {/* Output Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Generated Content
              </h2>
              {generatedContent && (
                <div className="flex space-x-2">
                  <button
                    onClick={copyToClipboard}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition duration-200"
                  >
                    Copy
                  </button>
                  <button
                    onClick={downloadContent}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-lg transition duration-200"
                  >
                    Download
                  </button>
                </div>
              )}
            </div>

            <div className="h-[calc(100vh-16rem)] overflow-y-auto">
              {!generatedContent && !isGenerating && (
                <div className="flex flex-col items-center justify-center h-full text-gray-400 dark:text-gray-500">
                  <svg className="w-24 h-24 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-lg font-medium">Your generated content will appear here</p>
                  <p className="text-sm mt-2">Fill out the form and click "Generate Content" to start</p>
                </div>
              )}

              {isGenerating && (
                <div className="flex flex-col items-center justify-center h-full">
                  <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mb-4"></div>
                  <p className="text-gray-600 dark:text-gray-300 text-lg">Crafting your elite content...</p>
                </div>
              )}

              {generatedContent && (
                <div className="prose dark:prose-invert max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-sm text-gray-800 dark:text-gray-200 leading-relaxed">
                    {generatedContent}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 text-center text-gray-600 dark:text-gray-400">
          <p className="text-sm">
            Powered by Advanced AI • SEO-Optimized • Publication-Ready
          </p>
        </div>
      </div>
    </main>
  )
}
