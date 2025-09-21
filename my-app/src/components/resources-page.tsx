import { ArrowLeft, FileText, Video, Headphones, Download, ExternalLink } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import type { Page } from '../App';

interface ResourcesPageProps {
  onNavigate: (page: Page) => void;
}

export function ResourcesPage({ onNavigate }: ResourcesPageProps) {
  const categories = [
    { name: 'Documents', icon: FileText, count: 45 },
    { name: 'Videos', icon: Video, count: 28 },
    { name: 'Audio', icon: Headphones, count: 15 }
  ];

  const resources = [
    {
      title: 'PWD Rights and Benefits Guide',
      type: 'PDF Document',
      size: '2.4 MB',
      downloads: 1250,
      accessibility: 'Screen reader compatible',
      category: 'Legal',
      link: '/assets/resources/pwd-rights.pdf'
    },
    {
      title: 'Job Interview Preparation',
      type: 'Video Tutorial',
      duration: '25 min',
      views: 890,
      accessibility: 'Subtitles available',
      category: 'Employment',
      link: '/assets/resources/interview-prep.mp4'
    },
    {
      title: 'Government Schemes Overview',
      type: 'Audio Guide',
      duration: '18 min',
      listens: 650,
      accessibility: 'Transcript available',
      category: 'Benefits',
      link: '/assets/resources/schemes-overview.mp3'
    },
    {
      title: 'Workplace Accommodation Guide',
      type: 'PDF Document',
      size: '1.8 MB',
      downloads: 780,
      accessibility: 'High contrast version',
      category: 'Employment',
      link: '/assets/resources/workplace-accommodation.pdf'
    }
  ];

  return (
    <div className="max-w-md mx-auto min-h-screen bg-gradient-to-br from-black to-gray-900 text-cream px-6">
      
      {/* Header */}
      <div className="bg-black text-cream px-6 py-4 flex items-center space-x-4 rounded-xl mt-6 mb-4">
        <button onClick={() => onNavigate('dashboard')}>
          <ArrowLeft className="w-6 h-6 text-cream" />
        </button>
        <h1 className="text-lg font-semibold">Resources</h1>
      </div>

      {/* Resource Categories */}
      <div className="mb-6">
        <div className="grid grid-cols-3 gap-3">
          {categories.map((category) => (
            <Card key={category.name} className="bg-black text-cream p-4 rounded-xl text-center shadow-sm">
              <category.icon className="w-6 h-6 text-cream mx-auto mb-2" />
              <h3 className="text-sm mb-1">{category.name}</h3>
              <p className="text-xs opacity-70">{category.count} items</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Featured Resource */}
      <div className="mb-6">
        <Card className="bg-gradient-to-r from-gray-800 to-black text-cream p-4 rounded-xl">
          <div className="space-y-3">
            <Badge className="bg-cream/20 text-cream border-0">Featured</Badge>
            <h3 className="text-base">Complete PWD Handbook 2025</h3>
            <p className="text-sm opacity-80">Comprehensive guide with all updated policies and benefits</p>
            <a
              href="/assets/resources/pwd-handbook-2025.pdf"
              target="_blank"
              className="w-full inline-flex items-center justify-center bg-cream text-black py-2 rounded-xl hover:bg-gray-200 transition"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Free
            </a>
          </div>
        </Card>
      </div>

      {/* Resources List */}
      <div>
        <h2 className="text-base mb-4">All Resources</h2>
        <div className="space-y-4">
          {resources.map((res, index) => (
            <Card key={index} className="bg-black text-cream p-4 rounded-xl shadow-sm">
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-base mb-1">{res.title}</h3>
                    <p className="text-sm opacity-70">{res.type}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-cream opacity-70" />
                </div>

                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="text-xs">{res.category}</Badge>
                  <Badge variant="outline" className="text-xs">{res.accessibility}</Badge>
                </div>

                <div className="flex items-center justify-between text-xs opacity-70">
                  <div className="space-y-1">
                    {res.size && <div>Size: {res.size}</div>}
                    {res.duration && <div>Duration: {res.duration}</div>}
                  </div>
                  <div className="text-right space-y-1">
                    {res.downloads && <div>{res.downloads} downloads</div>}
                    {res.views && <div>{res.views} views</div>}
                    {res.listens && <div>{res.listens} listens</div>}
                  </div>
                </div>

                <a
                  href={res.link}
                  target="_blank"
                  className="w-full inline-flex items-center justify-center bg-cream text-black py-2 rounded-xl hover:bg-gray-200 transition"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Access Resource
                </a>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="h-20"></div>
    </div>
  );
}
