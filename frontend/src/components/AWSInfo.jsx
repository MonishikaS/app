import Navbar from './Navbar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Cloud, Server, Database, Lock, Zap, Globe, ShieldCheck, Cpu } from 'lucide-react';

export default function AWSInfo({ user, onLogout }) {
  const features = [
    {
      icon: Server,
      title: 'EC2 Instances',
      description: 'Scalable compute capacity with auto-scaling groups for high availability',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Database,
      title: 'MongoDB Atlas',
      description: 'Managed database service with automated backups and multi-region replication',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Globe,
      title: 'CloudFront CDN',
      description: 'Global content delivery network for fast, secure content distribution',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Lock,
      title: 'AWS WAF',
      description: 'Web application firewall protecting against common web exploits',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Zap,
      title: 'Lambda Functions',
      description: 'Serverless compute for background tasks and automated workflows',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: ShieldCheck,
      title: 'IAM Security',
      description: 'Identity and access management with role-based access control',
      color: 'from-indigo-500 to-blue-500'
    },
  ];

  const architecture = [
    {
      layer: 'Frontend',
      tech: 'React + CloudFront',
      description: 'Static assets served via CDN for optimal performance'
    },
    {
      layer: 'API Gateway',
      tech: 'Application Load Balancer',
      description: 'Distributes traffic across multiple availability zones'
    },
    {
      layer: 'Backend',
      tech: 'FastAPI on EC2',
      description: 'Auto-scaling compute instances running Python backend'
    },
    {
      layer: 'Database',
      tech: 'MongoDB Atlas',
      description: 'Managed database with automated backups and monitoring'
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50" data-testid="aws-info-page">
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-orange-500 to-red-500 p-3 rounded-2xl shadow-lg">
              <Cloud className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">AWS Deployment Architecture</h1>
          <p className="text-slate-600">Enterprise-grade infrastructure powered by Amazon Web Services</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="card-hover bg-white/80 backdrop-blur-sm border-slate-200 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
                data-testid={`aws-feature-card-${index}`}
              >
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-br ${feature.color}`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="bg-white/80 backdrop-blur-sm border-slate-200 shadow-xl mb-8 animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cpu className="w-6 h-6" />
              System Architecture Layers
            </CardTitle>
            <CardDescription>How CloudTicket is architected on AWS</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {architecture.map((layer, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-gradient-to-r from-slate-50 to-blue-50 rounded-lg"
                  data-testid={`architecture-layer-${index}`}
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-500 text-white font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900 mb-1">{layer.layer}</h3>
                    <p className="text-sm text-blue-600 font-medium mb-2">{layer.tech}</p>
                    <p className="text-sm text-slate-600">{layer.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-xl animate-fade-in">
          <CardContent className="p-8">
            <div className="flex items-center gap-4 mb-4">
              <ShieldCheck className="w-12 h-12" />
              <div>
                <h2 className="text-2xl font-bold">Enterprise Security & Reliability</h2>
                <p className="opacity-90">Built with AWS best practices for mission-critical workloads</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <h3 className="font-semibold mb-2">99.99% Uptime</h3>
                <p className="text-sm opacity-90">Multi-AZ deployment ensures high availability</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <h3 className="font-semibold mb-2">Auto-Scaling</h3>
                <p className="text-sm opacity-90">Handles traffic spikes automatically</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <h3 className="font-semibold mb-2">Encrypted Data</h3>
                <p className="text-sm opacity-90">End-to-end encryption at rest and in transit</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
