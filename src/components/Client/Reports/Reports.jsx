import Navbar from '../Navbar/Navbar.jsx';
import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext.jsx";
import { API_URL } from "../../../config.js";

import ImageGallery from '../../Swiper/ImageGallery.jsx';
import GoogleMapsIcon from '../../../assets/google-maps.png';

const statusSteps = ["OPEN", "IN_PROGRESS", "SOLVED"];
const statusLabels = {
  OPEN: "Deschis",
  IN_PROGRESS: "In progres",
  SOLVED: "Rezolvat"
};
const statusColors = {
  OPEN: {
	text: "text-ocean-200",
	bg: "bg-ocean-200"
  },
  IN_PROGRESS: {
	text: "text-yellow-500",
	bg: "bg-yellow-500"
  },
  SOLVED: {
	text: "text-green-500",
	bg: "bg-green-500"
  }
};

export default function Reports() {
  const { fetchWithAuth, email } = useAuth();
  const [reports, setReports] = useState([]);
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState("TOATE");

  useEffect(() => {
    if (!email) return;
    fetchWithAuth(`${API_URL}/api/report/all-by-username/${email}`)
      .then(res => res.json())
      .then(data => setReports(Array.isArray(data) ? data : []))
      .catch(console.error);
  }, [email]);

  const filteredReports = filter === "TOATE"
    ? reports
    : reports.filter(r => r.status === filter);

  const toggleExpand = id => {
    setExpanded(prev => (prev === id ? null : id));
  };

  return (
    <div className="flex flex-col font-syne bg-gray-100 min-h-screen">
        <Navbar />
      {/* Filter buttons */}
      <div className='space-y-5 sm:space-y-7 p-4 sm:p-6 md:p-9 bg-gray-100 flex-1 max-w-7xl mx-auto w-full'>
          <div className="flex flex-wrap gap-2">
            {["TOATE", "OPEN", "IN_PROGRESS", "SOLVED"].map(s => (
              <button
                key={s}
                type="button"
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  filter === s
                    ? "bg-ocean-200 text-white"
                    : "bg-gray-200 text-black hover:bg-gray-300"
                }`}
                onClick={() => setFilter(s)}
              >
                {s === "TOATE" ? "Toate" : statusLabels[s]}
              </button>
            ))}
          </div>

          {filteredReports.length === 0 && (
            <div className="bg-white p-8 rounded-xl shadow-sm text-center text-gray-500">
              Nu exista rapoarte pentru filtrul selectat.
            </div>
          )}

          {/* Reports list */}
          {filteredReports.map(report => (
            <div
              key={report.id}
              className="bg-white p-4 sm:p-6 rounded-xl shadow-lg flex flex-col space-y-2 relative max-w-7xl mx-auto"
            >
              {/* Header: Expand/collapse + Title and Date */}
              <div className='flex flex-col-reverse sm:grid sm:grid-cols-[1fr_auto_1fr] items-center gap-3'>
                  <div className='sm:justify-self-start w-full sm:w-auto flex justify-center sm:justify-start'>
                      <button
                        type="button"
                        onClick={() => toggleExpand(report.id)}
                        className="bg-ocean-200 hover:bg-ocean-300 text-white px-3 py-1.5 text-sm rounded-full transition-colors"
                      >
                        {expanded === report.id ? "Ascunde detalii" : "Vezi detalii"}
                      </button>
                  </div>
                  <div className='flex flex-col items-center text-center min-w-0 max-w-full'>
                      <h2 className="text-lg font-semibold break-words">{report.title}</h2>
                      <p className="text-sm text-gray-500">
                        {new Date(report.createdAt).toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                            hour12: false
                        })}
                      </p>
                  </div>
                  <div className='hidden sm:block' />
              </div>
              {/* Stepper */}
              <div className="flex justify-between items-start px-1 sm:px-2 pt-4 sm:pt-5 gap-1">
			  {statusSteps.map((step, index) => {
				const currentIndex = statusSteps.indexOf(report.status);
				const isActive = index <= currentIndex;
				const activeColors = statusColors[report.status] || statusColors.OPEN;
					return (
						<div key={step} className="flex-1 flex flex-col items-center text-center">
						<div
							className={`w-8 h-8 flex items-center justify-center rounded-full border-2 text-sm ${
							isActive
								? `border-none ${activeColors.bg} text-white`
								: "border-gray-300 text-gray-400"
							}`}
						>
							{isActive ? "✓" : index + 1}
						</div>
						<span
							className={`text-xs sm:text-sm mt-1 ${
							isActive ? activeColors.text : "text-gray-400"
							}`}
						>
							{statusLabels[step]}
						</span>
						</div>
					);
				})}
              </div>
              
              {/* Expanded content */}
              {expanded === report.id && (
                <div className="pt-5">
                  <div className='flex justify-between px-1 sm:px-6 items-stretch lg:items-center flex-col lg:flex-row gap-6'>
                      <div className='flex flex-col gap-2 shadow-lg rounded-lg p-4 sm:p-7 w-full lg:w-auto lg:min-w-[280px]'>
                          <div className='flex flex-wrap'>
                            <p className="text-ocean-200">Categorie:</p>
                            <p className='break-words'>&nbsp;{report.category}</p>
                          </div>
                          <div className='flex flex-wrap'>
                            <p className="text-ocean-200">Latitudine:</p>
                            <p>&nbsp;{report.latitude}</p>
                          </div>
                          <div className='flex flex-wrap'>
                            <p className="text-ocean-200">Longitudine:</p>
                            <p>&nbsp;{report.longitude}</p>
                          </div>
                          <div className='mt-3 -mb-1'>
                            <a
                                target='_blank' 
                                rel="noopener noreferrer"
                                href={`https://www.google.com/maps?q=${report.latitude},${report.longitude}`} 
                                className='font-semibold hover:underline hover:text-ocean-200 flex items-center gap-2'>
                                    <img src={GoogleMapsIcon} alt="Google Maps Icon" className='h-5'/>
                                    <span>Vezi in Google Maps</span>
                            </a>
                          </div>
                      </div>
                      <div className='w-full max-w-md mx-auto lg:mx-0'>
							{
								report.imageUrls?.length > 0 ? (<ImageGallery images={report.imageUrls} gallery={true} />) : 
								(
									<div className="w-full sm:w-96 max-w-full h-56 bg-gray-200 rounded-lg flex justify-center items-center font-mono mx-auto">
                                    	Fara Imagini
                                	</div>
								)
							}
                      </div>

                  </div>
                  <div className='flex flex-col pt-5 px-1 sm:px-6 pb-2'>
                      <p className="text-ocean-200 font-medium">Descriere</p>
                      <p className='break-words'>{report.description}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}
