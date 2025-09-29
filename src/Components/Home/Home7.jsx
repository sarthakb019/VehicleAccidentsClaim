import { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight, HelpCircle } from 'lucide-react';

const faqData = [
	{
		question: 'What is the process for filing a motor vehicle accident lawsuit?',
		answer:
			'The process involves gathering evidence, filing the lawsuit with the appropriate court, and working with an attorney to present your case. It’s important to follow legal procedures and meet deadlines to ensure your case is valid.',
	},
	{
		question: 'How many motor vehicle accident cases are filed annually?',
		answer:
			'In the U.S., over 6 million motor vehicle accidents are reported annually, leading to thousands of personal injury lawsuits.',
	},
	{
		question: 'What if the driver responsible is uninsured?',
		answer:
			'If the responsible driver is uninsured, you may be able to file a claim through your own uninsured motorist coverage or pursue legal action against the driver directly.',
	},
	{
		question: 'What safety measures are being taken to prevent accidents?',
		answer:
			'Car manufacturers have implemented advanced safety technologies like automatic emergency braking, lane-keeping assist, and crash avoidance systems. Additionally, there are stricter regulations for driver training and vehicle safety standards.',
	},
	{
		question: 'What damages can I recover in a motor vehicle accident lawsuit?',
		answer:
			'In a motor vehicle accident lawsuit, you may recover damages for medical expenses, lost wages, pain and suffering, and property damage. Additionally, if the responsible party acted with gross negligence (such as DUI), punitive damages may also be awarded to punish the offender and deter similar actions.',
	},
];

export default function Home7() {
	const [isMobile, setIsMobile] = useState(false);
	const [activeIndex, setActiveIndex] = useState(null);

	useEffect(() => {
		const checkMobile = () => setIsMobile(window.innerWidth < 768);
		checkMobile();
		window.addEventListener('resize', checkMobile);
		return () => window.removeEventListener('resize', checkMobile);
	}, []);

	const toggleAccordion = (index) => {
		setActiveIndex(activeIndex === index ? null : index);
	};

	return (
		<div
			className={`min-h-screen bg-white px-4 md:px-8 ${
				isMobile ? 'py-12' : 'py-[60px]'
			}`}
		>
			{/* Hero Section */}
			<div className="bg-white text-white pb-3">
				<div className="max-w-7xl mx-auto text-center">
					<div className="flex justify-center mb-4">
						<div className="bg-[#FFEB1B] text-black p-4 rounded-full">
							<HelpCircle size={48} />
						</div>
					</div>
					<h1
						className="text-2xl text-[#2E5266] sm:text-4xl lg:text-6xl font-bold mb-2 font-inter"
						style={{ fontFamily: 'Inter, sans-serif', fontWeight:800 }}
					>
						FAQs on Filing a Motor 
						<br/>
						<span>Vehicle Accident Lawsuit</span>
					</h1>
				</div>
			</div>

			{/* Introduction */}
			<div className="mb-12 leading-relaxed max-w-4xl mx-auto">
				<p
					className="mb-4"
					style={{
						fontSize: isMobile ? '18px' : '18px',
						lineHeight: isMobile ? 'auto' : 'auto',
						fontFamily: 'Avenir Book, sans-serif',
						fontWeight: 400,
						color: '#2E5266',
						textAlign: isMobile ? 'center' : 'left',
					}}
				>
					Individuals who have been involved in motor vehicle accidents often have
					many questions about the legal process and their rights. Understanding
					the steps involved in filing a lawsuit can help you make informed
					decisions about your case. If you have been injured in a motor vehicle
					accident, you may be entitled to compensation for your damages.
				</p>
				<p
					style={{
						fontSize: isMobile ? '18px' : '18px',
						lineHeight: isMobile ? 'auto' : 'auto',
						fontFamily: 'Avenir Book, sans-serif',
						fontWeight: 400,
						color: '#2E5266',
						textAlign: isMobile ? 'center' : 'left',
					}}
				>
					Below are some common questions and answers about motor vehicle accident
					lawsuits. If you have specific questions related to your case or need
					assistance from an experienced motor vehicle accident attorney, reach out
					to us anytime during the day or night.
				</p>
			</div>

			{/* FAQ Accordion Section */}
			<div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-8">
				<div className="space-y-4">
					{faqData.map((item, index) => {
						const isActive = activeIndex === index;
						return (
							<div
								key={index}
								className="bg-[#F5F6F7] rounded-xl border border-gray-100 overflow-hidden"
							>
								<button
									onClick={() => toggleAccordion(index)}
									className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
								>
									<span
										style={{ color: '#2E5266', fontFamily: 'Inter, sans-serif' }}
										className="text-lg font-semibold text-gray-800 pr-4 pt-0 font-inter"
									>
										{item.question}
									</span>
									{isActive ? (
										<ChevronDown
											className="text-[#FFEB1B] flex-shrink-0"
											size={24}
										/>
									) : (
										<ChevronRight
											className="text-gray-400 flex-shrink-0"
											size={24}
										/>
									)}
								</button>
								{isActive && (
									<div className="px-6 pb-6">
										<div className="border-t border-gray-100 pt-4">
											<p
												className="text-gray-600 leading-relaxed font-inter"
												style={{
													fontFamily: 'Inter, sans-serif',
													fontSize: '18px',
													fontWeight: 400,
													fontStyle: 'normal',
													lineHeight: 'auto',
													letterSpacing: '0',
													color: '#2E5266',
												}}
											>
												{item.answer}
											</p>
										</div>
									</div>
								)}
							</div>
						);
					})}
				</div>
			</div>
		</div>
	);
}
