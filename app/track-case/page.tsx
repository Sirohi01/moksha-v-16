'use client';
import { useState } from 'react';
import { Container } from '@/components/ui/Elements';
import { InputField } from '@/components/ui/FormFields';
import Button from '@/components/ui/Button';
import { Search, Package, Clock, CheckCircle, AlertCircle, XCircle, MapPin, Calendar, User, Phone, Mail } from 'lucide-react';

const statusConfig = {
  received: {
    icon: Package,
    color: 'blue',
    label: 'Received',
    description: 'Case has been registered in our system'
  },
  under_investigation: {
    icon: Clock,
    color: 'yellow',
    label: 'Under Investigation',
    description: 'Our team is investigating the case'
  },
  police_notified: {
    icon: AlertCircle,
    color: 'orange',
    label: 'Police Notified',
    description: 'Local authorities have been informed'
  },
  in_progress: {
    icon: Clock,
    color: 'purple',
    label: 'In Progress',
    description: 'Cremation arrangements are being made'
  },
  cremation_completed: {
    icon: CheckCircle,
    color: 'green',
    label: 'Cremation Completed',
    description: 'Final rites have been performed with dignity'
  },
  closed: {
    icon: XCircle,
    color: 'gray',
    label: 'Closed',
    description: 'Case has been closed'
  }
};

export default function TrackCasePage() {
  const [caseId, setCaseId] = useState('');
  const [loading, setLoading] = useState(false);
  const [caseData, setCaseData] = useState<any>(null);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setCaseData(null);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000'}/api/body-reports/track/${caseId}`);
      const data = await response.json();

      if (data.success) {
        setCaseData(data.report);
      } else {
        setError(data.message || 'Case not found');
      }
    } catch (err) {
      setError('Failed to fetch case details. Please try again.');
      console.error('Track case error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    const config = statusConfig[status as keyof typeof statusConfig];
    return config?.color || 'gray';
  };

  const getStatusIcon = (status: string) => {
    const config = statusConfig[status as keyof typeof statusConfig];
    return config?.icon || AlertCircle;
  };

  return (
    <section className="py-20 bg-gradient-to-b from-cream-50 to-white">
      <Container>
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-stone-800 mb-4">
              Track Your Case
            </h1>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto">
              Enter your case reference ID to track the status of your body report
            </p>
          </div>

          {/* Search Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <InputField
                  label=""
                  type="text"
                  value={caseId}
                  onChange={(e) => setCaseId(e.target.value)}
                  placeholder="Enter Case ID (e.g., MS-BODY-2026-00001)"
                  required
                  className="text-lg"
                />
              </div>
              <Button
                type="submit"
                disabled={loading}
                className="sm:mt-0 h-14 px-8"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Searching...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5 mr-2" />
                    Track Case
                  </>
                )}
              </Button>
            </form>

            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                <p className="text-red-800 text-sm">{error}</p>
              </div>
            )}
          </div>

          {/* Case Details */}
          {caseData && (
            <div className="space-y-6">
              {/* Status Card */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-stone-800 mb-1">
                      Case: {caseData.caseId}
                    </h2>
                    <p className="text-stone-600">
                      Reported on {new Date(caseData.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                  <div className={`px-4 py-2 rounded-full bg-${getStatusColor(caseData.status)}-100 text-${getStatusColor(caseData.status)}-800 font-semibold`}>
                    {statusConfig[caseData.status as keyof typeof statusConfig]?.label || caseData.status}
                  </div>
                </div>

                {/* Status Timeline */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-stone-800 mb-4">Status Timeline</h3>
                  {Object.entries(statusConfig).map(([key, config], index) => {
                    const Icon = config.icon;
                    const isActive = key === caseData.status;
                    const isPast = Object.keys(statusConfig).indexOf(key) < Object.keys(statusConfig).indexOf(caseData.status);
                    
                    return (
                      <div key={key} className="flex items-start gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                          isActive ? `bg-${config.color}-100` : isPast ? 'bg-green-100' : 'bg-stone-100'
                        }`}>
                          <Icon className={`w-5 h-5 ${
                            isActive ? `text-${config.color}-600` : isPast ? 'text-green-600' : 'text-stone-400'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <h4 className={`font-semibold ${
                            isActive || isPast ? 'text-stone-800' : 'text-stone-400'
                          }`}>
                            {config.label}
                          </h4>
                          <p className={`text-sm ${
                            isActive || isPast ? 'text-stone-600' : 'text-stone-400'
                          }`}>
                            {config.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Location Details */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h3 className="font-semibold text-stone-800 mb-4 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-saffron-600" />
                  Location Details
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-stone-600 mb-1">City</p>
                    <p className="font-semibold text-stone-800">{caseData.city}</p>
                  </div>
                  <div>
                    <p className="text-sm text-stone-600 mb-1">State</p>
                    <p className="font-semibold text-stone-800">{caseData.state}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-sm text-stone-600 mb-1">Location</p>
                    <p className="font-semibold text-stone-800">{caseData.location}</p>
                  </div>
                </div>
              </div>

              {/* Reporter Details */}
              {caseData.reporterName && (
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <h3 className="font-semibold text-stone-800 mb-4 flex items-center gap-2">
                    <User className="w-5 h-5 text-saffron-600" />
                    Reporter Information
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-stone-600 mb-1">Name</p>
                      <p className="font-semibold text-stone-800">{caseData.reporterName}</p>
                    </div>
                    {caseData.reporterPhone && (
                      <div>
                        <p className="text-sm text-stone-600 mb-1">Phone</p>
                        <p className="font-semibold text-stone-800">{caseData.reporterPhone}</p>
                      </div>
                    )}
                    {caseData.reporterEmail && (
                      <div className="md:col-span-2">
                        <p className="text-sm text-stone-600 mb-1">Email</p>
                        <p className="font-semibold text-stone-800">{caseData.reporterEmail}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Updates */}
              {caseData.updates && caseData.updates.length > 0 && (
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <h3 className="font-semibold text-stone-800 mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-saffron-600" />
                    Case Updates
                  </h3>
                  <div className="space-y-4">
                    {caseData.updates.map((update: any, index: number) => (
                      <div key={index} className="border-l-4 border-saffron-500 pl-4 py-2">
                        <p className="text-stone-800">{update.note}</p>
                        <p className="text-sm text-stone-500 mt-1">
                          {new Date(update.date).toLocaleString('en-IN')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Help Section */}
              <div className="bg-saffron-50 border border-saffron-200 rounded-2xl p-6">
                <h3 className="font-semibold text-stone-800 mb-2">Need Help?</h3>
                <p className="text-stone-600 mb-4">
                  If you have any questions about this case, please contact our support team.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a href="tel:1800123456" className="flex items-center gap-2 text-saffron-700 hover:text-saffron-800 font-semibold">
                    <Phone className="w-4 h-4" />
                    1800-123-456
                  </a>
                  <a href="mailto:support@mokshaseva.org" className="flex items-center gap-2 text-saffron-700 hover:text-saffron-800 font-semibold">
                    <Mail className="w-4 h-4" />
                    support@mokshaseva.org
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Info Box */}
          {!caseData && !error && (
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
              <h3 className="font-semibold text-blue-900 mb-2">How to track your case?</h3>
              <ul className="space-y-2 text-blue-800">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Enter the case reference ID you received via email</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>Case IDs follow the format: MS-BODY-2026-XXXXX</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>You can track your case 24/7 from anywhere</span>
                </li>
              </ul>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
