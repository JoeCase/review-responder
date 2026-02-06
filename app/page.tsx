'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Copy, Check, Sparkles } from 'lucide-react'

export default function Home() {
  const [review, setReview] = useState('')
  const [businessType, setBusinessType] = useState('restaurant')
  const [responses, setResponses] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState<number | null>(null)

  const generateResponses = async () => {
    if (!review.trim()) return
    
    setLoading(true)
    
    // Simulate AI response generation
    // In real app, this would call OpenAI API
    const mockResponses = [
      `Thank you for taking the time to share your experience with us. We're delighted to hear that you enjoyed your visit and we look forward to welcoming you back soon!`,
      
      `We really appreciate your feedback! It means a lot to us that you had a great experience. Thank you for supporting our ${businessType}, and we hope to see you again!`,
      
      `Thank you so much for your kind words! Our team works hard to provide the best experience possible, and reviews like yours make it all worthwhile. Come back soon!`
    ]
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setResponses(mockResponses)
    setLoading(false)
  }

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text)
    setCopied(index)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-blue-600" />
            <h1 className="text-xl font-bold text-slate-900">ReviewReply.ai</h1>
          </div>
          <nav className="flex items-center gap-4">
            <a href="#pricing" className="text-sm text-slate-600 hover:text-slate-900">Pricing</a>
            <Button variant="outline" size="sm">Sign In</Button>
            <Button size="sm">Get Started</Button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">
          Respond to Google Reviews in Seconds
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
          AI-powered responses that sound professional and personal. 
          Save 5-10 minutes per review. Free up your time to focus on your business.
        </p>
        
        {/* Stats */}
        <div className="flex justify-center gap-8 text-sm text-slate-500">
          <span>⚡ 3 responses in seconds</span>
          <span>🎯 Professional tone</span>
          <span>⏱️ Save hours every week</span>
        </div>
      </section>

      {/* Main App */}
      <section className="max-w-4xl mx-auto px-4 pb-16">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Generate Review Responses</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Business Type */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Business Type
              </label>
              <Select value={businessType} onValueChange={setBusinessType}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="restaurant">Restaurant / Cafe</SelectItem>
                  <SelectItem value="salon">Hair Salon / Spa</SelectItem>
                  <SelectItem value="retail">Retail Shop</SelectItem>
                  <SelectItem value="service">Service Business</SelectItem>
                  <SelectItem value="healthcare">Healthcare / Clinic</SelectItem>
                  <SelectItem value="trades">Trades (Plumber/Electrician)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Review Input */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Paste the Google Review
              </label>
              <Textarea
                placeholder="Great food and friendly service! Will definitely be back..."
                value={review}
                onChange={(e) => setReview(e.target.value)}
                className="min-h-[120px]"
              />
              <p className="text-xs text-slate-500 mt-1">
                Free plan: 5 responses total • Pro: Unlimited
              </p>
            </div>

            {/* Generate Button */}
            <Button 
              onClick={generateResponses}
              disabled={loading || !review.trim()}
              className="w-full h-12 text-lg"
            >
              {loading ? (
                <>
                  <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate Responses
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Generated Responses */}
        {responses.length > 0 && (
          <div className="mt-8 space-y-4">
            <h3 className="text-lg font-semibold text-slate-900">
              Choose a Response:
            </h3>
            {responses.map((response, index) => (
              <Card key={index} className="border-blue-200">
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start gap-4">
                    <p className="text-slate-700 leading-relaxed flex-1">
                      {response}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(response, index)}
                      className="shrink-0"
                    >
                      {copied === index ? (
                        <Check className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* How It Works */}
      <section className="bg-white border-t border-slate-200 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-2xl font-bold text-center text-slate-900 mb-12">
            How It Works
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold">1</span>
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Paste Review</h4>
              <p className="text-sm text-slate-600">
                Copy the Google review and paste it into the generator
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold">2</span>
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">AI Generates</h4>
              <p className="text-sm text-slate-600">
                Get 3 professional responses tailored to your business
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-blue-600 font-bold">3</span>
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Copy & Post</h4>
              <p className="text-sm text-slate-600">
                Choose the best response, copy, and paste into Google
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="text-2xl font-bold text-center text-slate-900 mb-12">
            Simple Pricing
          </h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {/* Free */}
            <Card className="border-slate-200">
              <CardHeader>
                <CardTitle className="text-lg">Free</CardTitle>
                <p className="text-3xl font-bold text-slate-900">$0</p>
                <p className="text-sm text-slate-500">Get started</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>✓ 5 response generations</li>
                  <li>✓ All business types</li>
                  <li>✓ 3 response options each</li>
                  <li>✓ Copy to clipboard</li>
                </ul>
              </CardContent>
            </Card>

            {/* Pro */}
            <Card className="border-blue-500 border-2">
              <CardHeader>
                <CardTitle className="text-lg">Pro</CardTitle>
                <p className="text-3xl font-bold text-slate-900">$19<span className="text-base font-normal text-slate-500">/mo</span></p>
                <p className="text-sm text-slate-500">For busy businesses</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>✓ Unlimited responses</li>
                  <li>✓ All business types</li>
                  <li>✓ 3 response options each</li>
                  <li>✓ Response history</li>
                  <li>✓ Priority support</li>
                </ul>
                <Button className="w-full mt-4">Upgrade to Pro</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm">
            © 2026 ReviewReply.ai • Built for local businesses
          </p>
        </div>
      </footer>
    </div>
  )
}
