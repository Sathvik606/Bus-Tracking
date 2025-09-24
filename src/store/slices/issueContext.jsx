import React, { createContext, useContext, useState } from 'react';

const IssueContext = createContext();

export const IssueProvider = ({ children }) => {
  const [issues, setIssues] = useState([]);

  const reportIssue = (issue) => setIssues((prev) => [...prev, issue]);
  const updateIssueStatus = (issueId, status) => {
    setIssues((prev) => prev.map((i) => (i.id === issueId ? { ...i, status } : i)));
  };

  // Export these functions for direct import
  IssueContext.reportIssue = reportIssue;
  IssueContext.updateIssueStatus = updateIssueStatus;

  return (
    <IssueContext.Provider value={{ issues, setIssues, reportIssue, updateIssueStatus }}>
      {children}
    </IssueContext.Provider>
  );
};

export const useIssueContext = () => {
  const context = useContext(IssueContext);
  if (!context) throw new Error('useIssueContext must be used within IssueProvider');
  return context;
};
