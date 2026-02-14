import { useState, useCallback } from 'react';

export const useReports = () => {
    const [reports, setReports] = useState([]);
    const [currentReport, setCurrentReport] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const addReport = useCallback((report) => {
        const newReport = {
            ...report,
            id: Date.now(),
            uploadedAt: new Date().toISOString()
        };
        setReports(prev => [newReport, ...prev]);
        return newReport;
    }, []);

    const removeReport = useCallback((id) => {
        setReports(prev => prev.filter(r => r.id !== id));
    }, []);

    const getReportById = useCallback((id) => {
        return reports.find(r => r.id === id);
    }, [reports]);

    return {
        reports,
        currentReport,
        setCurrentReport,
        isAnalyzing,
        setIsAnalyzing,
        addReport,
        removeReport,
        getReportById
    };
};

export default useReports;
