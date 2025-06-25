import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useState, useEffect } from 'react';

import { navLinks } from '../../constants/index.js';

const Navbar = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

	// Handle window resize
	useEffect(() => {
		const handleResize = () => {
			const mobile = window.innerWidth <= 768;
			setIsMobile(mobile);

			if (!mobile && isMenuOpen) {
				setIsMenuOpen(false);
			}
		};

		handleResize(); // Initialize on component mount
		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	}, [isMenuOpen]);

	const toggleMenu = () => {
		setIsMenuOpen(!isMenuOpen);
	};

	useGSAP(() => {
		const navTween = gsap.timeline({
			scrollTrigger: {
				trigger: 'nav',
				start: 'bottom top'
			}
		});

		navTween.fromTo('nav', { backgroundColor: 'transparent' }, {
			backgroundColor: '#00000050',
			backdropFilter: 'blur(10px)',
			duration: 1,
			ease: 'power1.inOut'
		});
	});

	return (
		<nav style={styles.nav}>
			<div style={styles.container}>
				<a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
					<img src="/images/logo.png" alt="logo" />
					<p>Harbor Haven</p>
				</a>

				{/* Desktop Navigation */}
				{!isMobile && (
					<ul style={styles.desktopMenu}>
						{navLinks.map((link) => (
							<li key={link.id} style={styles.desktopMenuItem}>
								<a href={`#${link.id}`} style={styles.navLink}>{link.title}</a>
							</li>
						))}
					</ul>
				)}

				{/* Mobile Menu Button */}
				{isMobile && (
					<button
						onClick={toggleMenu}
						style={styles.menuButton}
						aria-label="Toggle menu"
					>
						<span style={{
							...styles.menuBar,
							width: '20px',
							height: '2px',
							transform: isMenuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none'
						}}></span>
						<span style={{
							...styles.menuBar,
							width: '20px',
							height: '2px',
							opacity: isMenuOpen ? 0 : 1
						}}></span>
						<span style={{
							...styles.menuBar,
							width: '20px',
							height: '2px',
							transform: isMenuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none'
						}}></span>
					</button>
				)}

				{/* Mobile Navigation */}
				{isMobile && isMenuOpen && (
					<ul style={styles.mobileMenu}>
						{navLinks.map((link) => (
							<li key={link.id} style={styles.mobileMenuItem}>
								<a
									href={`#${link.id}`}
									style={styles.mobileNavLink}
									onClick={toggleMenu}
								>
									{link.title}
								</a>
							</li>
						))}
					</ul>
				)}
			</div>
		</nav>
	);
};

const styles = {
	desktopMenu: {
		display: 'flex',
		listStyle: 'none',
		gap: '30px',
		margin: 0,
		padding: 0
	},
	desktopMenuItem: {
		margin: 0,
	},
	navLink: {
		color: 'white',
		textDecoration: 'none',
		fontSize: '16px',
		fontWeight: '500',
		transition: 'color 0.3s ease',
		'&:hover': {
			color: '#cccccc'
		}
	},
	nav: {
		position: 'fixed',
		width: '100%',
		top: 0,
		zIndex: 100,
		padding: '1rem'
	},
	container: {
		width: '100%',
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center', // This ensures vertical alignment
		padding: '0 20px',
		flexDirection: 'row',
	},
	menuButton: {
		display: 'flex',
		flexDirection: 'column',
		justifyContent: 'center', // Changed to center
		width: '30px',
		height: '21px',
		background: 'none',
		border: 'none',
		cursor: 'pointer',
		padding: 0,
		zIndex: 101
	},
	menuBar: {
		width: '30px',
		height: '3px',
		backgroundColor: 'white',
		transition: 'all 0.3s ease',
		marginBottom: '5px'
	},
	mobileMenu: {
		position: 'fixed',
		top: 0,
		right: 0,
		width: '70%',
		height: '100vh',
		backgroundColor: 'rgba(0, 0, 0, 0.9)',
		display: 'flex',
		flexDirection: 'column',
		justifyContent: 'center',
		alignItems: 'center',
		listStyle: 'none',
		padding: '50px 0',
		margin: 0,
		zIndex: 100,
		animation: 'slideIn 0.3s forwards',
		boxShadow: '-5px 0 15px rgba(0, 0, 0, 0.2)'
	},
	mobileMenuItem: {
		margin: '15px 0',
		width: '100%',
		textAlign: 'center'
	},
	mobileNavLink: {
		color: 'white',
		textDecoration: 'none',
		fontSize: '24px',
		fontWeight: '500',
		padding: '10px',
		display: 'block',
		transition: 'background-color 0.3s ease',
		'&:hover': {
			backgroundColor: 'rgba(255, 255, 255, 0.1)'
		}
	}
};

export default Navbar;