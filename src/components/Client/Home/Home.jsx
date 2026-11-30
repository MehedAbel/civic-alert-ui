import { useEffect, useState, useRef } from 'react';
import { useAuth } from '../../../context/AuthContext.jsx';

import Navbar from '../Navbar/Navbar.jsx';
import Loader from '../../Modal/Loader/Loader.jsx';

import './Home.css';
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from 'react-leaflet';
import { Icon } from 'leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';

import 'react-leaflet-cluster/dist/assets/MarkerCluster.css';
import 'react-leaflet-cluster/dist/assets/MarkerCluster.Default.css';

import InfrastructureIcon from '../../../assets/legend/infrastructure.png'
import ConstructionIcon from '../../../assets/legend/construction.png';
import TransportIcon from '../../../assets/legend/transport.png';
import CrashIcon from '../../../assets/legend/crash.png';
import InfrastructurePin from '../../../assets/legend/infrastructure-pin.png';
import ConstructionPin from '../../../assets/legend/construction-pin.png';
import TransportPin from '../../../assets/legend/transport-pin.png';
import AccidentPin from '../../../assets/legend/accident-pin.png';
import DefaultPin from '../../../assets/pin-marker.png';
import GoogleMapsIcon from '../../../assets/google-maps.png';
import { API_URL } from '../../../config.js';
import ErrorMessage from '../../Error/Error.jsx';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import ImageGallery from '../../Swiper/ImageGallery.jsx';

const MyMap = ({ children }) => {
    const map = useMap();

    useEffect(() => {
        window.leafletMap = map;
    }, [map]);

    return children;
}

const ClickHandler = ({onMapClick, isPlacingMarker}) => {
    useMapEvents({
        click: (e) => {
            if (isPlacingMarker) {
                onMapClick(e.latlng);
            }
        }
    });

    return null;
};

function ImageUpload() {
    const [selectedFiles, setSelectedFiles] = useState([]);
  
    const handleFileChange = (e) => {
      setSelectedFiles(Array.from(e.target.files));
    };
  
    return (
      <div className="flex flex-col items-center justify-center">
        <input 
          type="file" 
          id="file-upload" 
          className="hidden" 
          accept="image/*" 
          multiple 
          onChange={handleFileChange}
        />
        
        <label 
          htmlFor="file-upload" 
          className="flex flex-col items-center justify-center w-48 h-48 border-2 border-dashed border-gray-400 rounded-lg cursor-pointer hover:border-blue-500"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-12 w-12 text-gray-400 hover:text-blue-500" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16v4m0 0h10m-10 0v-4m0-4h10m-6-6h6a2 2 0 012 2v12a2 2 0 01-2 2h-6a2 2 0 01-2-2V6a2 2 0 012-2z" />
          </svg>
          <span className="mt-2 text-gray-500">
            {selectedFiles.length > 0 
              ? `${selectedFiles.length} imagini selectate`
              : 'Încarcă imagini'
            }
          </span>
        </label>
      </div>
    );
  }

const getPinIcon = (category) => {
    switch (category) {
        case 'Infrastructura':
            return new Icon({
                iconUrl: InfrastructurePin,
                iconSize: [48, 50]
            });
        case 'Constructii si lucrari publice':
            return new Icon({
                iconUrl: ConstructionPin,
                iconSize: [48, 50]
            });
        case 'Transport':
            return new Icon({
                iconUrl: TransportPin,
                iconSize: [48, 50]
            });
        case 'Accident':
            return new Icon({
                iconUrl: AccidentPin,
                iconSize: [48, 50]
            });
        default:
            return new Icon({
                iconUrl: DefaultPin,
                iconSize: [48, 50]
            });
    }
}

const getCategoryIcon = (category) => {
    switch (category) {
        case 'Infrastructura':
            return InfrastructureIcon;
        case 'Constructii si lucrari publice':
            return ConstructionIcon;
        case 'Transport':
            return TransportIcon;
        case 'Accident':
            return CrashIcon;
        default:
            return null;
    }
}

const truncate = (text, maxLength) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
};
  

const Home = () => {
    const { isAuthenticated, role, email, logout } = useAuth();

    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');
    const [isPlacingMarker, setIsPlacingMarker] = useState(false);
    const [clickedLocation, setClickedLocation] = useState(null);
    const [createReportModalOpen, setCreateReportModalOpen] = useState(false);
    const [selectedReport, setSelectedReport] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [activeMarker, setActiveMarker] = useState(null);
    const [reportDetails, setReportDetails] = useState({
        latitude: 0,
        longitude: 0,
        title: '',
        description: '',
        category: '',
        images: []
    });

    const [reports, setReports] = useState([]);

    const [wasFormSubmitted, setWasFormSubmitted] = useState(false);
    const [formError, setFormError] = useState('');

    const inputRefs = useRef({
        title: null,
        description: null,
        category: null
    });

    const formErrorRef = useRef();

    useEffect(() => {
        setFormError('');
    }, [reportDetails, wasFormSubmitted]);

    const isFieldInvalid = (fieldName) => {
        return reportDetails[fieldName] === '';
    };

    const getErrorMessage = (fieldName) => {
        // keep the error message in the DOM for screen readers

        const invalidFieldError = 'This field is required';
        let errorMessage = null;

        const fieldValue = reportDetails[fieldName];

        if (!fieldValue && wasFormSubmitted) {
            errorMessage = invalidFieldError;
        }

        if (errorMessage) {
            return <ErrorMessage errorMessage={errorMessage} id={fieldName + 'Error'} />;
        }

        return (
            <ErrorMessage
                errorMessage={errorMessage}
                id={fieldName + 'Error'}
                style={{ position: 'absolute', left: '-99999px' }}
            />
        );
    };

    const isFormValid = () => {
        return !(
            isFieldInvalid('title') ||
            isFieldInvalid('description') ||
            isFieldInvalid('category')
        );
    };

    const fetchReports = async () => {
        const token = localStorage.getItem('token');
        if (!token || token === 'null' || token === 'undefined') {
            logout();
            return;
        }
        try {
            const response = await fetch(`${API_URL}/api/report/all`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                }
            });
            if (response.status === 401) {
                logout();
                return;
            }
            if (!response.ok) {
                throw Error('Failed to fetch reports');
            }

            const data = await response.json();

            console.log(data);
            setReports(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error(error.message);
        }
    }

    useEffect(() => {
        fetchReports();
    }, []);

    const openViewModal = (report) => {
        setSelectedReport(report);
        setIsViewModalOpen(true);
    }

    const closeViewModal = () => {
        setSelectedReport(null);
        setIsViewModalOpen(false);
    }

    const handleMapClick = (latlng) => {
        setReportDetails({
            ...reportDetails,
            latitude: latlng.lat,
            longitude: latlng.lng
        })

        setClickedLocation(latlng);
        setCreateReportModalOpen(true);
        setIsPlacingMarker(false);
    };

    const handleTogglePlaceMarker = () => {
        setIsPlacingMarker((prevState) => !prevState);
    };

    const handleInputChange = (e) => {
        setReportDetails({
            ...reportDetails,
            [e.target.name]: e.target.value
        });  
    };

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        setReportDetails({
            ...reportDetails,
            images: [...reportDetails.images, ...files]
        });
    };

    // legend toggle
    const [showLegend, setShowLegend] = useState(false);

    const toggleLegend = () => {
        setShowLegend(!showLegend);
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setWasFormSubmitted(true);

        if (!isFormValid()) {
            for (let input in inputRefs.current) {
                if (isFieldInvalid(input)) {
                    const event = new Event('click'); // it doesn't read the error without this when using the screen reader
                    inputRefs.current[input].focus();
                    inputRefs.current[input].dispatchEvent(event);
                    return;
                }
            }
        }
        
        setLoadingMessage('Submitting report...');
        setIsLoading(true);

        const formData = new FormData();
        formData.append('report', JSON.stringify({
            title: reportDetails.title,
            description: reportDetails.description,
            category: reportDetails.category,
            latitude: reportDetails.latitude,
            longitude: reportDetails.longitude
        }));

        reportDetails.images.forEach((image) => {
            formData.append(`images`, image);
        });

        try {
            const response = await fetch(`${API_URL}/api/report`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: formData
            })

            if (response.status === 401) {
                logout();
                return;
            }

            if (!response.ok) {
                throw Error('Failed to submit report');
            }

            fetchReports();
        } catch (error) {
            console.error(error.message);
            setFormError(error.message);
            formErrorRef.current.focus();
        } finally {
            setIsLoading(false);
            setLoadingMessage('');
            setCreateReportModalOpen(false);
            setWasFormSubmitted(false);
            setReportDetails({
                latitude: 0,
                longitude: 0,
                title: '',
                description: '',
                category: '',
                images: []
            })
        }
    }

    return (
        <div className='min-h-screen h-dvh flex flex-col overflow-hidden'>
            {isLoading && <Loader message={loadingMessage}/>}
            <Navbar />
            <div className='bg-blue-100 relative flex-1 min-h-0 flex overflow-hidden'>
                {/* view report modal */}
                {isViewModalOpen && selectedReport && (
                    <div className="fixed inset-x-0 bottom-0 top-16 sm:top-20 z-30 md:static md:inset-auto md:z-auto md:w-96 md:shrink-0 flex items-center justify-center font-syne">
                        <div className="bg-white w-full md:w-96 shadow-lg h-full flex flex-col justify-between relative">
                            <div className='flex-1 overflow-y-auto flex flex-col pb-4'>
                                {
                                    selectedReport.imageUrls?.length > 0 ? (<ImageGallery images={selectedReport.imageUrls} />) :
                                    (
                                        <div className="w-full h-48 sm:h-56 bg-gray-200 rounded-lg flex justify-center items-center font-mono">
                                            Fara Imagini
                                        </div>
                                    )
                                }
                                    <h2 className="text-xl font-bold text-center mt-5 px-4 break-words">{selectedReport.title}</h2>
                                    <hr className='mt-5 bg-ocean-light h-0.5 mx-4 opacity-50 rounded-md'/>
                                    <div className='flex justify-between gap-4 mx-4 mt-5'>
                                        <div className='flex flex-col'>
                                            <span className="font-medium text-ocean-light">Data si timpul</span>
                                            <span className='font-semibold text-sm sm:text-base'> {new Date(selectedReport.createdAt).toLocaleDateString('en-GB', {
                                                day: '2-digit',
                                                month: '2-digit',
                                                year: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit',
                                                hour12: false
                                            })}
                                            </span>
                                        </div>
                                        <div className='flex flex-col text-right'>
                                            <span className="font-medium text-ocean-light">Categorie</span>
                                            <span className='font-semibold text-sm sm:text-base break-words'>{selectedReport.category}</span>
                                        </div>
                                    </div>
                                    <hr className='mt-5 bg-ocean-light h-0.5 mx-4 opacity-50 rounded-md'/>
                                    <div className='mt-5 mx-4 flex flex-col'>
                                        <div className="font-medium text-ocean-light">Descriere</div>
                                        <div className='break-words mt-1'>{selectedReport.description}</div>
                                    </div>
                            </div>
                            <div className='bg-gray-100 h-12 shrink-0 flex items-center justify-end px-4'>
                                <a
                                    target='_blank' 
                                    rel="noopener noreferrer"
                                    href={`https://www.google.com/maps?q=${selectedReport.latitude},${selectedReport.longitude}`} 
                                    className='font-semibold hover:underline hover:text-ocean-200 flex items-center gap-2'>
                                        <img src={GoogleMapsIcon} alt="Google Maps Icon" className='h-5'/>
                                        <p>Vezi in Google Maps</p>
                                </a>
                            </div>

                            <button 
                                type="button"
                                aria-label="Inchide raport"
                                onClick={closeViewModal} 
                                className="absolute text-base top-3 right-3 text-white bg-gray-600/75 hover:bg-gray-700 z-20 w-8 h-8 flex items-center justify-center rounded-full font-semibold"
                            >
                                X
                            </button>
                        </div>
                    </div>
                )}

                <div className='h-full w-full relative flex-1 min-w-0'>
                    <MapContainer center={[44.3100, 23.8100]} zoom={13} className={"z-0 w-full h-full"}>
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url='https://tile.openstreetmap.org/{z}/{x}/{y}.png'
                            referrerPolicy="strict-origin-when-cross-origin"
                        />
                        <ClickHandler onMapClick={handleMapClick} isPlacingMarker={isPlacingMarker}/>
                    
                        <MyMap className=''>
                            <MarkerClusterGroup
                                chunkedLoading
                            >
                                {
                                    reports.map((report, index) => {
                    
                    
                                        return (
                                        <Marker
                                            position={[report.latitude, report.longitude]}
                                            icon={getPinIcon(report.category)}
                                            key={report.id ?? index}
                                        >
                                            <Popup>
                                                {/* POPUP */}
                                                <div className="p-1 sm:p-2 w-56 sm:w-64 font-syne relative">
                                                    <h2 className="text-base sm:text-lg font-bold text-center break-words">{report.title}</h2>
                                                    <hr className='mx-4 bg-ocean-light h-0.5 opacity-50 rounded-md mt-2'/>
                                                    <div className="mt-1 text-xs sm:text-sm">
                                                        <p><span className="font-medium text-ocean-light">Data si timpul:</span> {new Date(report.createdAt).toLocaleDateString('en-GB', {
                                                            day: '2-digit',
                                                            month: '2-digit',
                                                            year: 'numeric',
                                                            hour: '2-digit',
                                                            minute: '2-digit',
                                                            hour12: false
                                                        })}</p>
                                                    </div>
                                                        {/* <p><span className="font-medium text-ocean-light">Categorie:</span> {report.category}</p> */}
                                                        <p className="text-xs sm:text-sm break-words"><span className="font-medium text-ocean-light">Descriere:</span> {truncate(report.description, 80)}</p>
                                                    {report.imageUrls?.length > 0 ? (
                                                        <Swiper
                                                            modules={[Pagination]}
                                                            spaceBetween={50}
                                                            slidesPerView={1}
                                                            pagination={{
                                                                clickable: true,
                                                            }}
                                                            className="w-full h-36 sm:h-44 rounded-lg overflow-hidden mt-2"
                                                        >
                                                            {report.imageUrls.map((image, idx) => {
                                                                return (
                                                                    <SwiperSlide key={idx}>
                                                                        <img
                                                                            src={image}
                                                                            alt={`Imagine ${idx + 1}`}
                                                                            className="object-cover w-full h-full"
                                                                        />
                                                                    </SwiperSlide>
                                                                );
                                                            })}
                                                        </Swiper>
                                                    ) : (
                                                        <div className="w-full h-36 sm:h-44 bg-gray-200 rounded-lg flex justify-center items-center font-mono mt-2">
                                                            No Image
                                                        </div>
                                                    )}
                    
                                                    <button
                                                        type="button"
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            openViewModal(report);
                                                            const popup = e.target.closest('.leaflet-popup');
                                                            if (popup) {
                                                                const map = window.leafletMap;
                                                                map.closePopup();
                                                            }
                                                        }}
                                                        className='w-full py-2 bg-ocean-200 text-white font-semibold rounded-3xl hover:bg-ocean-300 mt-3 text-sm sm:text-base'>
                                                            Vezi Raport
                                                    </button>
                                                    <div 
                                                        className='absolute -top-5 -left-5 sm:-top-6 sm:-left-6 bg-white rounded-full h-10 w-10 sm:h-12 sm:w-12 flex items-center justify-center p-2 shadow-md'
                                                    >
                                                        <img src={getCategoryIcon(report.category)} alt="Category Icon" className='h-5'/>
                                                    </div>
                                                    
                                                </div>
                                                
                                            </Popup>
                                        </Marker>
                                    )})
                                }
                            </MarkerClusterGroup>
                        </MyMap>                    
                    </MapContainer>

                    {/* place marker button */}
                    {
                        isPlacingMarker ? 
                        (
                            <div className='bg-white border border-gray-300 rounded-2xl px-3 pb-4 font-syne absolute top-3 left-14 right-3 sm:right-auto sm:top-4 sm:left-14 z-30 shadow-md max-w-xs'>
                                <div className='flex justify-end'>
                                    <button type="button" aria-label="Anuleaza plasarea" onClick={handleTogglePlaceMarker} className='font-syne text-sm sm:text-base text-white w-7 h-7 flex items-center justify-center mt-2 mb-1 font-semibold bg-gray-400 hover:bg-gray-500 rounded-full'>
                                        X
                                    </button>
                                </div>
                                <div className='px-3 pb-1 pt-1 text-center text-sm sm:text-base'>
                                    Faceti click pe harta unde s-a intamplat evenimentul
                                </div>
                            </div>
                        ) : 
                        (
                            <button
                                type="button"
                                className="absolute top-3 left-14 sm:top-4 sm:left-14 z-20 bg-white border border-gray-300 rounded-xl sm:rounded-2xl px-3 py-1.5 sm:px-4 sm:py-2 font-syne font-semibold text-sm sm:text-lg md:text-xl shadow-md hover:bg-gray-50"
                                disabled={createReportModalOpen}
                                style={{ opacity: createReportModalOpen ? 0.5 : 1 }}
                                onClick={handleTogglePlaceMarker}
                            >
                                Creati un raport
                            </button>
                        )
                    }

                    {/* toggle legend */}
                    <div className={`absolute top-3 right-3 sm:top-4 sm:right-4 ${showLegend ? 'z-30' : 'z-20'} ${isPlacingMarker ? 'hidden sm:block' : ''}`} style={{ opacity: createReportModalOpen ? 0.5 : 1 }}>
                        {!showLegend ? (
                            <button 
                                type="button"
                                onClick={toggleLegend} 
                                disabled={createReportModalOpen} 
                                className='bg-white border border-gray-300 rounded-xl sm:rounded-2xl px-3 py-1.5 sm:px-4 sm:py-2 font-syne font-semibold text-sm sm:text-lg md:text-xl shadow-md hover:bg-gray-50'>Legenda</button>
                        ) : (
                            <div className='bg-white border border-gray-300 rounded-2xl px-2 pb-4 font-syne shadow-lg w-72 max-w-[calc(100vw-1.5rem)]'>
                                <div className='flex justify-end'>
                                    <button type="button" aria-label="Inchide legenda" onClick={toggleLegend} className='font-syne text-sm sm:text-base w-7 h-7 flex items-center justify-center mt-2 mb-1 font-semibold text-white bg-gray-400 hover:bg-gray-500 rounded-full'>
                                        X
                                    </button>
                                </div>
                                <div className='px-2 pb-1 pt-1 flex flex-col gap-3 sm:gap-4'>
                                    <div className='flex items-center gap-3 sm:gap-4'>
                                        <div className='basis-1/6 flex justify-center items-center'>
                                            <img src={InfrastructureIcon} alt="Infrastructura" className='h-8 sm:h-9'/>
                                        </div>
                                        <p className='text-sm sm:text-base text-center px-3 py-2 bg-ocean-200 text-white rounded-2xl basis-5/6'>Infrastructura</p>
                                    </div>
                                    <div className='flex items-center gap-3 sm:gap-4'>
                                        <div className='basis-1/6 flex justify-center items-center'>
                                            <img src={TransportIcon} alt="Transport" className='h-8 sm:h-9'/>
                                        </div>
                                        <p className='text-sm sm:text-base text-center px-3 py-2 bg-ocean-200 text-white rounded-2xl basis-5/6'>Transport</p>
                                    </div>
                                    <div className='flex items-center gap-3 sm:gap-4'>
                                        <div className='basis-1/6 flex justify-center items-center'>
                                            <img src={ConstructionIcon} alt="Constructii si lucrari publice" className='h-8 sm:h-9'/>
                                        </div>
                                        <p className='text-sm sm:text-base text-center px-3 py-2 bg-ocean-200 text-white rounded-2xl basis-5/6'>Constructii si lucrari publice</p>
                                    </div>
                                    <div className='flex items-center gap-3 sm:gap-4'>
                                        <div className='basis-1/6 flex justify-center items-center'>
                                            <img src={CrashIcon} alt="Accident" className='h-8 sm:h-9'/>
                                        </div>
                                        <p className='text-sm sm:text-base text-center px-3 py-2 bg-ocean-200 text-white rounded-2xl basis-5/6'>Accident</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            
            {/* create report modal */}
            {createReportModalOpen && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-50 p-4 overflow-y-auto font-syne">
                <div className="bg-white p-5 sm:p-6 rounded-xl w-full max-w-md max-h-[90vh] overflow-y-auto relative my-auto shadow-xl">
                    <h2 className="text-xl font-bold mb-2 text-center">Creeaza Raport</h2>
                    <ErrorMessage errorMessage={formError} ariaLive="assertive" ref={formErrorRef} className={`${formError ? 'block' : 'hidden'}`}/>
                    {clickedLocation && (
                        <p className="text-xs sm:text-sm text-gray-600 text-center">
                            Lat: {clickedLocation.lat.toFixed(5)}, Lng: {clickedLocation.lng.toFixed(5)}
                        </p>
                    )}

                    <label htmlFor="category" className="block mt-3 text-sm font-medium">Categorie*</label>
                    <select
                        name="category"
                        id="category"
                        value={reportDetails.category}
                        onChange={handleInputChange}
                        ref={(ref) => inputRefs.current.category = ref}
                        className="w-full border p-2 rounded-md bg-white"
                        required
                    >
                        <option value="">Selecteaza o categorie</option>
                        <option value="Infrastructura">Infrastructura</option>
                        <option value="Accident">Accident</option>
                        <option value="Transport">Transport</option>
                        <option value="Constructii si lucrari publice">Constructii si lucrari publice</option>
                    </select>
                    {getErrorMessage('category')}

                    <label htmlFor="title" className="block mt-3 text-sm font-medium">Titlu*</label>
                    <input
                        maxLength={50}
                        type="text"
                        name="title"
                        id="title"
                        value={reportDetails.title}
                        onChange={handleInputChange}
                        ref={(ref) => inputRefs.current.title = ref}
                        className="w-full border p-2 rounded-md"
                        required
                    />
                    {getErrorMessage('title')}

                    <label htmlFor="description" className="block mt-3 text-sm font-medium">Descriere*</label>
                    <textarea
                        maxLength={255}
                        name="description"
                        id="description"
                        rows={3}
                        value={reportDetails.description}
                        onChange={handleInputChange}
                        ref={(ref) => inputRefs.current.description = ref}
                        className="w-full border p-2 rounded-md"
                        required
                    />
                    {getErrorMessage('description')}

                    <label htmlFor="images" className='block mt-3 text-sm font-medium'>Imagini</label>
                    <input 
                        type="file" 
                        name='images'
                        id="images"
                        onChange={handleImageChange}
                        className='w-full border p-2 rounded-md hidden'
                        accept='image/*'
                        multiple
                    />
                    <label htmlFor="images" className='cursor-pointer w-full flex justify-center items-center h-28 sm:h-36 text-ocean-200 border border-ocean-200 border-opacity-60 rounded-lg hover:shadow-inner mt-1'>
                        {
                            reportDetails.images.length > 0 ? (
                                <p>{reportDetails.images.length} imagini selectate</p>
                            ) : 
                            (
                                <p>Alege Imagini</p>
                            )
                        }
                    </label>

                    <div className="flex justify-center mt-4">
                        <button type="button" onClick={handleSubmit} className="px-5 py-2 bg-ocean-200 text-white rounded-lg hover:bg-ocean-light font-semibold">Trimite Raport</button>
                    </div>

                    <button type="button" aria-label="Inchide formular" onClick={() => setCreateReportModalOpen(false)} className="absolute top-3 left-4 text-ocean-light hover:text-ocean-dark rounded-md font-semibold text-3xl leading-none px-2 py-1">{"<"}</button>
                </div>
            </div>
            )}

        </div>
    );
}

export default Home;
