import gsap from 'gsap';
import { SplitText } from 'gsap/all'
import { useGSAP } from '@gsap/react'

const About = () => {
	useGSAP(() => {
		const titleSplit = SplitText.create('#about h2', {
			type: 'words'
		})

		const scrollTimeline = gsap.timeline({
			scrollTrigger: {
				trigger: '#about',
				start: 'top center'
			}
		})

		scrollTimeline
			.from(titleSplit.words, {
				opacity: 0, duration: 1, yPercent: 100, ease: 'expo.out', stagger: 0.02
			})
			.from('.top-grid div, .bottom-grid div', {
				opacity: 0, duration: 1, ease: 'power1.inOut', stagger: 0.04,
			}, '-=0.5')
	})

	return (
		<div id="about">
			<div className="mb-16 md:px-0 px-5">
				<div className="content">
					<div className="md:col-span-8">
						<p className="badge">Best Beverages</p>
						<h2>
							Where every detail matters <span className="text-white">-</span>
							from muddle to garnish
						</h2>
					</div>

					<div className="sub-content">
						<p>
							Every beverage we serve is a reflection of our obsession with detail — from the first muddle to the final garnish. That care is what turns a simple drink into something truly memorable.
						</p>

						<div>
							<p className="md:text-3xl text-xl font-bold">
								<span>4.5</span>/5
							</p>
							<p className="text-sm text-white-100">
								More than +12000 customers
							</p>
						</div>
					</div>
				</div>
			</div>

			<div className="space-y-4">
				<div className="top-grid grid grid-cols-2 md:grid-cols-12 gap-4">
					<div className="col-span-1 md:col-span-3 h-[200px]">
						<div className="noisy" />
						<img
							src="/images/abt1.png"
							alt="grid-img-1"
							className="w-full h-full object-cover rounded-lg"
						/>
					</div>

					<div className="col-span-1 md:col-span-3 h-[200px]">
						<div className="noisy" />
						<img
							src="/images/abt2.png"
							alt="grid-img-5"
							className="w-full h-full object-cover rounded-lg"
						/>
					</div>

					<div className="col-span-2 md:col-span-6 h-[200px] mt-4 md:mt-0">
						<div className="noisy" />
						<img
							src="/images/abt5.png"
							alt="grid-img-2"
							className="w-full h-full object-cover rounded-lg"
						/>
					</div>
				</div>

				<div className="bottom-grid grid grid-cols-2 md:grid-cols-12 gap-4">
					<div className="col-span-1 md:col-span-4 h-[200px]">
						<div className="noisy" />
						<img
							src="/images/abt4.png"
							alt="grid-img-4"
							className="w-full h-full object-cover rounded-lg"
						/>
					</div>

					<div className="col-span-1 md:col-span-8 h-[200px]">
						<div className="noisy" />
						<img
							src="/images/abt3.png"
							alt="grid-img-3"
							className="w-full h-full object-cover rounded-lg"
						/>
					</div>
				</div>
			</div>

		</div>
	)
}
export default About
