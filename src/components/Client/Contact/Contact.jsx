import Navbar from '../Navbar/Navbar.jsx';
import Headset from '../../../assets/headset.png';
import ThumbUp from '../../../assets/thumb-up.png';
import Mail from '../../../assets/mail.png';
import Phone from '../../../assets/telephone.png';

export default function Contact() {

	return (
		<div className="flex flex-col font-syne min-h-screen bg-gray-100">
			<Navbar />
			<div className='flex flex-col p-4 sm:p-6 md:p-9 gap-6 bg-gray-100 max-w-7xl mx-auto w-full'>
				<div className='flex'>
					<h1 className='text-2xl font-semibold'>Contact</h1>
				</div>
				<div className='grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8'>
                    <div className='bg-white p-4 sm:p-6 w-full flex flex-col rounded-md justify-between shadow-sm'>
                        <div>
                            <h2 className='text-xl font-medium'>Centru de Asistenta</h2>
                            <p className='text-gray-400 text-sm'>Pentru asistenta personalizata, va rugam sa accesati centrul nostru de suport online</p>
                        </div>
                        <div className='flex flex-col gap-2 items-center mt-6'>
                            <div className='bg-sky-100 rounded-full p-6'>
                                <img src={Headset} alt="" className='h-16' />
                            </div>
                            <h3 className='font-bold text-base mt-4 text-center'>Aveti nevoie de ajutor?</h3>
                            <p className='text-center text-sm text-gray-600'>
                                Echipa noastra de suport este pregatita sa va ajute cu orice intrebare sau 
                                problema intampinata
                            </p>
                            <a className='bg-ocean-200 hover:bg-ocean-300 text-white px-4 py-2 rounded-md text-sm mt-3 text-center transition-colors' href='https://share.hsforms.com/1pnr84g2xSCaBDJDhZRr2bwsuexz'>Accesati centrul de suport</a>
                        </div>
                        <div className='flex flex-col items-center mt-8'>
                            <hr className='w-full'/>
                            <p className='text-center text-sm text-gray-400 mt-4'>
                                Centrul nostru de suport ofera articole de ajutor, tutoriale video si posibilitatea de a deschide
                                un tichet de asistenta. 
                            </p>
                        </div>
                    </div>
                    <div className='bg-white p-4 sm:p-6 w-full flex flex-col rounded-md justify-between shadow-sm'>
                        <div>
                            <h2 className='text-xl font-medium'>Feedback</h2>
                            <p className='text-gray-400 text-sm'>Ajutati-ne sa imbunatatim platforma Civic Alert prin feedback-ul dvs.</p>
                        </div>
                        <div className='flex flex-col gap-2 items-center mt-6'>
                            <div className='bg-green-100 rounded-full p-6'>
                                <img src={ThumbUp} alt="" className='h-16' />
                            </div>
                            <h3 className='font-bold text-base mt-4 text-center'>Parerea dvs. conteaza!</h3>
                            <p className='text-center text-sm text-gray-600'>
                                Feedback-ul utilizatorilor ne ajuta sa imbunatatim constant serviciile si
                                sa oferim o experienta mai buna pentru toti cetatenii
                            </p>
                            <a className='bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-sm mt-3 text-center transition-colors' href="https://docs.google.com/forms/d/e/1FAIpQLSfd1CibXfPfN7aTZVsuG66wrzVZaKxHvOefGBeAtsyckKuJug/viewform">Completati formularul de feedback</a>
                        </div>
                        <div className='flex flex-col items-center mt-8'>
                            <hr className='w-full'/>
                            <p className='text-center text-sm text-gray-400 mt-4'>
                                Formularul nostru de feedback este anonim sa si va va lua cateva minute sa-l completati 
                            </p>
                        </div>
                    </div>
				</div>
                <div className='flex flex-col items-center mt-2 sm:mt-4 bg-white w-full p-4 sm:p-6 rounded-md shadow-sm'>
                    <div className='flex flex-col w-full'>
                        <h2 className='text-xl font-medium'>Informatii de contact</h2>
                        <p className='text-gray-400 text-sm'>Alte modalitati de a ne contacta</p>
                    </div>
                    <div className='flex flex-col sm:flex-row justify-between gap-6 w-full mt-5 mb-2'>
                        <div className='flex gap-3 flex-1 items-start'>
                            <img src={Mail} alt="" className='h-9 shrink-0' />
                            <div className='min-w-0'>
                                <h3 className='text-base font-medium'>Adresa de e-mail</h3>
                                <a className='text-sm text-gray-600 underline break-all' href="mailto:alertcivic@gmail.com">alertcivic@gmail.com</a>
                                <p className='text-xs text-gray-600'>Raspundem la emailuri in termen de 24 - 48 de ore</p>
                            </div>
                        </div>
                        <div className='flex gap-3 flex-1 items-start'>
                            <img src={Phone} alt="" className='h-9 shrink-0' />
                            <div className='min-w-0'>
                                <h3 className='text-base font-medium'>Telefon</h3>
                                <p className='text-sm text-gray-600 underline'>+40 123 456 789</p>
                                <p className='text-xs text-gray-600'>Program: Luni - Vineri, 9:00 - 18:00</p>
                            </div>
                        </div>
                    </div>
                </div>
			</div>
		</div>
	);
}