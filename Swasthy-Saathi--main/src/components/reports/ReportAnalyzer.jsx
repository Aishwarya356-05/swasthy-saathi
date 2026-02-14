import React, { useState } from 'react';
import { DocumentTextIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';
import AbnormalValueCard from './AbnormalValueCard';
import HealthTrendChart from './HealthTrendChart';
import { toast } from 'react-toastify';
import { analyzeMedicalReport } from '../../services/geminiApi';

const ReportAnalyzer = ({ report }) => {
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [error, setError] = useState(null);

  // ─── Real Gemini AI analysis ───
  React.useEffect(() => {
    const analyzeReport = async () => {
      setIsAnalyzing(true);
      setError(null);

      try {
        const result = await analyzeMedicalReport(report.file);

        if (result && result.tests && result.tests.length > 0) {
          // Ensure all tests have required fields
          const cleanedResult = {
            summary: result.summary || {
              patientName: 'Patient',
              age: '-',
              gender: '-',
              reportDate: new Date().toLocaleDateString(),
              labName: 'Lab Report'
            },
            tests: result.tests.map(test => ({
              name: test.name || 'Unknown Test',
              value: test.value || '-',
              range: test.range || '-',
              status: test.status || 'normal',
              explanation: test.explanation || 'No details available.'
            })),
            recommendations: result.recommendations || [
              'Please consult your doctor for detailed interpretation'
            ]
          };

          setAnalysis(cleanedResult);
          toast.success(`Analyzed ${cleanedResult.tests.length} test results!`);
        } else {
          setError('Could not extract test results from this report. Please ensure the image is clear.');
          toast.warning('Could not analyze the report. Try a clearer image.');
        }
      } catch (err) {
        console.error('Report analysis failed:', err);
        setError('Analysis failed. Please check your internet connection and try again.');
        toast.error('Report analysis failed. Please try again.');
      } finally {
        setIsAnalyzing(false);
      }
    };

    analyzeReport();
  }, [report]);

  const downloadReport = () => {
    const element = document.createElement('a');
    const file = new Blob([JSON.stringify(analysis, null, 2)], { type: 'application/json' });
    element.href = URL.createObjectURL(file);
    element.download = `health-report-${new Date().toISOString()}.json`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    toast.success('Report downloaded!');
  };

  const retryAnalysis = () => {
    setError(null);
    setIsAnalyzing(true);
    // Re-trigger useEffect isn't straightforward, so we do it manually
    const analyzeAgain = async () => {
      try {
        const result = await analyzeMedicalReport(report.file);
        if (result && result.tests && result.tests.length > 0) {
          const cleanedResult = {
            summary: result.summary || {
              patientName: 'Patient',
              reportDate: new Date().toLocaleDateString(),
              labName: 'Lab Report'
            },
            tests: result.tests.map(test => ({
              name: test.name || 'Unknown Test',
              value: test.value || '-',
              range: test.range || '-',
              status: test.status || 'normal',
              explanation: test.explanation || 'No details available.'
            })),
            recommendations: result.recommendations || []
          };
          setAnalysis(cleanedResult);
          toast.success(`Analyzed ${cleanedResult.tests.length} test results!`);
        } else {
          setError('Could not extract test results. Try a clearer image.');
        }
      } catch (err) {
        setError('Analysis failed. Please try again.');
      } finally {
        setIsAnalyzing(false);
      }
    };
    analyzeAgain();
  };

  if (isAnalyzing) {
    return (
      <div className="bg-card rounded-2xl p-12 text-center">
        <div className="wave-animation text-primary justify-center mb-4">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <p className="text-text-secondary mb-2">AI is analyzing your medical report...</p>
        <p className="text-sm text-text-secondary">Extracting and interpreting test results</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-card rounded-2xl p-8 text-center">
        <p className="text-danger text-lg mb-4">⚠️ {error}</p>
        <button
          onClick={retryAnalysis}
          className="bg-primary text-white px-6 py-3 rounded-full hover:bg-opacity-90"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!analysis) return null;

  const normalCount = analysis.tests.filter(t => t.status === 'normal').length;
  const borderlineCount = analysis.tests.filter(t => t.status === 'borderline').length;
  const abnormalCount = analysis.tests.filter(t => t.status === 'abnormal').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-card rounded-2xl p-6">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-full flex items-center justify-center">
              <DocumentTextIcon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">{report.name}</h2>
              <p className="text-text-secondary">
                {analysis.summary.reportDate || 'Report'}
                {analysis.summary.labName ? ` • ${analysis.summary.labName}` : ''}
              </p>
              {analysis.summary.patientName && (
                <p className="text-sm text-text-secondary">
                  Patient: {analysis.summary.patientName}
                  {analysis.summary.age ? `, ${analysis.summary.age} yrs` : ''}
                  {analysis.summary.gender ? `, ${analysis.summary.gender}` : ''}
                </p>
              )}
            </div>
          </div>
          <button
            onClick={downloadReport}
            className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-full hover:bg-opacity-90"
          >
            <ArrowDownTrayIcon className="w-4 h-4" />
            Download
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200 dark:border-gray-700">
        {['overview', 'details', 'recommendations'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-3 font-medium capitalize transition border-b-2 ${activeTab === tab
                ? 'border-primary text-primary'
                : 'border-transparent text-text-secondary hover:text-text'
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === 'overview' && (
          <>
            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-success mb-2">{normalCount}</div>
                <div className="text-text-secondary">Normal</div>
              </div>
              <div className="bg-card rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-warning mb-2">{borderlineCount}</div>
                <div className="text-text-secondary">Borderline</div>
              </div>
              <div className="bg-card rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold text-danger mb-2">{abnormalCount}</div>
                <div className="text-text-secondary">Abnormal</div>
              </div>
            </div>

            {/* Key Findings */}
            <div className="bg-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4">Key Findings</h3>
              {analysis.tests.filter(t => t.status !== 'normal').length > 0 ? (
                <div className="space-y-4">
                  {analysis.tests
                    .filter(t => t.status !== 'normal')
                    .map((test, index) => (
                      <div key={index} className="p-4 bg-background rounded-xl">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">{test.name}</p>
                            <p className="text-sm text-text-secondary">{test.value} ({test.status})</p>
                          </div>
                          <span className={
                            test.status === 'abnormal'
                              ? 'text-danger'
                              : 'text-warning'
                          }>
                            {test.status === 'abnormal' ? '🔴' : '🟡'}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <p className="text-success font-medium">✅ All test results are within normal range!</p>
              )}
            </div>
          </>
        )}

        {activeTab === 'details' && (
          <div className="space-y-4">
            {analysis.tests.map((test, index) => (
              <AbnormalValueCard key={index} {...test} />
            ))}
          </div>
        )}

        {activeTab === 'recommendations' && (
          <div className="bg-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold mb-4">AI Recommendations</h3>
            {analysis.recommendations.length > 0 ? (
              <ul className="space-y-3">
                {analysis.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-primary mt-1">•</span>
                    <span className="text-text">{rec}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-text-secondary">No specific recommendations at this time.</p>
            )}

            <div className="mt-6 p-4 bg-warning bg-opacity-10 rounded-xl">
              <p className="text-warning font-medium mb-2">⚠️ Important</p>
              <p className="text-sm text-text-secondary">
                This is an AI-generated analysis based on the uploaded report image.
                Results depend on image quality and may not be 100% accurate.
                Always consult with your healthcare provider for proper medical advice.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReportAnalyzer;
