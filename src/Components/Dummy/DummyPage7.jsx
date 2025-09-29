import Button from "@mui/material/Button"
import Card from "@mui/material/Card"
import ExpandMoreIcon from "@mui/icons-material/ExpandMore"
import { dummyStyles, getTypographyStyle, getComponentStyle } from './DummyStyles';
import { useState } from 'react';

const faqData = [
	{
		id: 1,
		question: "How do I know if I have a case?",
		answer: "If your accident resulted from another party's negligence, you may have a valid case. A free claim evaluation will clarify your options."
	},
	{
		id: 2,
		question: "What should I do immediately after an accident?",
		answer: "Collect evidence, report the accident to the police, seek medical attention, and consult legal support early to protect your rights."
	},
	{
		id: 3,
		question: "What does \"No Win, No Fee\" mean?",
		answer: "You don't pay unless we successfully secure compensation for your claim."
	},
	{
		id: 4,
		question: "What compensation can I receive?",
		answer: "You may be eligible for medical costs, lost wages, property damage, and pain & suffering."
	},
	{
		id: 5,
		question: "How long will my claim take?",
		answer: "Timelines vary depending on accident complexity. Some cases resolve in months; others take longer if litigation is required."
	}
]

export default function DummyPage7() {
	const [expandedFaq, setExpandedFaq] = useState(null);

	const toggleFaq = (faqId) => {
		setExpandedFaq(expandedFaq === faqId ? null : faqId);
	};

	return (
		<div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
			<div className="max-w-4xl mx-auto">
				{/* Header Section */}
				<div className="mb-12 text-center">
					<div style={getComponentStyle('testimonialBadgeContainer')} className="mb-6">
						<span style={getTypographyStyle('testimonialBadge')}>FAQ</span>
					</div>
					<h1 
						className="mb-6 text-balance"
						style={{
							...getTypographyStyle('h1'),
							fontSize: '2.5rem', // 4xl md:5xl
						}}
					>
						Frequently Asked Questions
					</h1>
					<p 
						className="max-w-3xl mx-auto leading-relaxed text-lg"
						style={getTypographyStyle('body')}
					>
						Accident claims can feel confusing. Here are some of the most common questions we answer for victims of motor vehicle accidents:
					</p>
				</div>

				{/* FAQ Section */}
				<div className="space-y-4 mb-8">
					{faqData.map((faq) => (
						<Card
							key={faq.id}
							style={{
								...getComponentStyle('testimonialCard'),
								cursor: 'pointer',
								transition: 'all 0.3s ease'
							}}
							onClick={() => toggleFaq(faq.id)}
							onMouseEnter={(e) => {
								Object.assign(e.currentTarget.style, getComponentStyle('testimonialCardHover'));
							}}
							onMouseLeave={(e) => {
								Object.assign(e.currentTarget.style, {
									...getComponentStyle('testimonialCard'),
									cursor: 'pointer'
								});
							}}
						>
							<div className="flex justify-between items-center">
								<h3 
									style={{
										...getTypographyStyle('testimonialName'),
										fontSize: '1.1rem',
										fontWeight: '600',
										flex: 1,
										paddingRight: '1rem'
									}}
								>
									{faq.question}
								</h3>
								<ExpandMoreIcon
									style={{
										transform: expandedFaq === faq.id ? 'rotate(180deg)' : 'rotate(0deg)',
										transition: 'transform 0.3s ease',
										color: '#666'
									}}
								/>
							</div>
							{expandedFaq === faq.id && (
								<div 
									style={{
										marginTop: '1rem',
										paddingTop: '1rem',
										borderTop: '1px solid #e5e7eb'
									}}
								>
									<p style={{
										...getTypographyStyle('body'),
										lineHeight: '1.6',
										margin: 0
									}}>
										{faq.answer}
									</p>
								</div>
							)}
						</Card>
					))}
				</div>

				{/* Call to Action */}
				<div className="text-center">
					<Button
						variant="contained"
						size="large"
						style={{
							...getComponentStyle('seeAllButton'),
							backgroundColor: '#2563eb',
							color: 'white',
							padding: '12px 32px',
							fontSize: '1rem'
						}}
					>
						Get Free Claim Evaluation
					</Button>
				</div>
			</div>
		</div>
	)
}
