import React, { Fragment, useEffect, useState } from "react";
import axios from "axios";

const apiURL = process.env.REACT_APP_API_URL;

const MatchingPanel = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      const response = await axios.get(`${apiURL}/api/matching/global-matches`);
      if (response.data && response.data.matches) {
        setMatches(response.data.matches);
      }
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-4">Loading matches...</div>;
  }

  return (
    <Fragment>
      <div className="m-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Smart Matching Insights</h2>
          <button 
            onClick={fetchMatches}
            className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-700"
          >
            Refresh Matches
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.length > 0 ? (
            matches.map((match, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-2.5 py-0.5 rounded-full">
                    Match Score: {match.matchScore}
                  </span>
                  <span className="text-gray-400 text-xs">#{index + 1}</span>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Organ Available</h3>
                    <p className="text-lg font-bold text-gray-900">{match.organ.name}</p>
                    <p className="text-sm text-gray-600">{match.organ.hospital}</p>
                  </div>

                  <div className="flex justify-center">
                    <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Recipient Waiting</h3>
                    <p className="text-lg font-bold text-gray-900">{match.recipient.name}</p>
                    <div className="flex items-center space-x-2">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${match.recipient.urgency > 25 ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
                        Urgency: {match.recipient.urgency}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-50 flex justify-end">
                  <button className="text-yellow-700 font-semibold text-sm hover:underline">
                    Initiate Coordination →
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
              <p className="text-gray-500">No active matches found. Add organs and requests to see suggestions.</p>
            </div>
          )}
        </div>
      </div>
    </Fragment>
  );
};

export default MatchingPanel;
