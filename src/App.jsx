import React, { useState } from 'react'
import './App.css'

function Navbar() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <div className="brand">
          <img src="/image/logo.2b96f31d.png" alt="Educate" className="logo-img" />
          <span className="brand-name">EduConnect Punjab</span>
        </div>
        <button className="btn btn-login">Login</button>
        {/* <a
          href="https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-login"
        >
          Login
        </a> */}
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero hero-full">
      <img
        className="hero-bg"
        src="https://educateapp.in/_next/static/media/Banner.f6564e73.svg"
        alt="Hero background"
      />
      <div className="hero-overlay">
        <div className="container hero-content">
          <p className="trust">Nabha Govt. School goes Digital</p>
          <h1 className="title">
            Learning 
            <br />
            Made Digital
          </h1>
          <p className="subtitle">
            Our initiative empowers Nabha Government School with modern digital learning tools, ensuring better access and engagement for both teachers and students.
          </p>
          <div className="cta-row">
            <button className="btn btn-primary">Get Started</button>
            <button className="btn btn-secondary">Learn More</button>
          </div>
        </div>
        
        <div className="card score-card center-card">
          <div className="card-row">
            <span className="emoji">🔍</span>
            <span className="card-title">Score and Solution</span>
          </div>
          <div className="metrics">
            <div className="metric"><span className="dot dot-green" />9 Correct</div>
            <div className="metric"><span className="dot dot-red" />1 Incorrect</div>
            <div className="metric"><span className="dot dot-gray" />0 Unattempted</div>
          </div>
        </div>
      </div>
      <button className="support-fab">💬 Support</button>
    </section>
  )
}

function StatsSection() {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          <div className="stats-left">
            <h2 className="stats-title">
              Transforming Learning  <br />
              at Nabha Govt. School<br />
              <span className="highlight">across 135 countries</span>
            </h2>
          </div>
          
          <div className="stats-cards">
            <div className="stat-card stat-card-primary">
              <div className="stat-number">2,000++</div>
              <div className="stat-label">Quizzes &<br />Tests Attempted</div>
            </div>
            
            <div className="stats-right">
              <div className="stat-card stat-card-secondary">
                <div className="stat-number">500+</div>
                <div className="stat-label">Students Benefited</div>
              </div>
              
              <div className="stat-card stat-card-secondary">
                <div className="stat-number">1,000+</div>
                <div className="stat-label">Digital Classes Conducted</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProductSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  const images = [
    "https://educatemisc.s3.ap-south-1.amazonaws.com/educateWebsiteImages/slider-1.png",
    "https://educatemisc.s3.ap-south-1.amazonaws.com/educateWebsiteImages/slider-2.png", 
    "https://educatemisc.s3.ap-south-1.amazonaws.com/educateWebsiteImages/slider-4.png",
    "https://educatemisc.s3.ap-south-1.amazonaws.com/educateWebsiteImages/slider-5.png",
    "https://educatemisc.s3.ap-south-1.amazonaws.com/educateWebsiteImages/slider-6.png",
    "https://educatemisc.s3.ap-south-1.amazonaws.com/educateWebsiteImages/slider-7.png",
    "https://educatemisc.s3.ap-south-1.amazonaws.com/educateWebsiteImages/slider-8.png",
    "https://educatemisc.s3.ap-south-1.amazonaws.com/educateWebsiteImages/slider-9.png"
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const getVisibleImages = () => {
    const result = [];
    for (let i = -2; i <= 2; i++) {
      const index = (currentImageIndex + i + images.length) % images.length;
      result.push({ src: images[index], offset: i });
    }
    return result;
  };

  return (
    <section className="product-section">
      <div className="container">
        <div className="product-grid">
          <div className="product-left">
            <div className="product-badge">KEY INITIATIVE</div>
            <h2 className="product-title">Digital Learning at Nabha</h2>
            <p className="product-description">
              A smart classroom solution to make teaching and learning easier at Nabha Govt. School.
            </p>
            <button className="btn btn-download">See Features</button>
          </div>
          
          <div className="product-right">
            <div className="product-carousel">
              <button className="product-nav-btn product-nav-prev" onClick={prevImage}>
                ←
              </button>
              
              <div className="product-images-container">
                <div className="product-images-track">
                  {getVisibleImages().map((image, index) => (
                    <div
                      key={`${currentImageIndex}-${index}`}
                      className={`product-image-item ${
                        image.offset === 0 ? 'center' : 
                        Math.abs(image.offset) === 1 ? 'side' : 'far'
                      }`}
                    >
                      <img
                        src={image.src}
                        alt={`Product Screenshot ${index + 1}`}
                        className="product-carousel-image"
                      />
                    </div>
                  ))}
                </div>
              </div>
              
              <button className="product-nav-btn product-nav-next" onClick={nextImage}>
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function WhyChooseSection() {
  return (
    <section className="why-choose-section">
      <div className="container">
        <div className="why-choose-header">
          <h2 className="why-choose-main-title">
            Why Digital Learning for <span className="brand-highlight">Nabha</span>
          </h2>
        </div>
        
        <div className="why-choose-content">
          <div className="why-choose-left">
            <div className="teach-badge">TEACH</div>
            <h3 className="why-choose-title">
              Teach Your<br />
              Student Online
            </h3>
            
            <div className="features-list">
              <div className="feature-item">
                <span className="check-icon">✓</span>
                <span className="feature-text">Smart Digital Classrooms for Students</span>
              </div>
              <div className="feature-item">
                <span className="check-icon">✓</span>
                <span className="feature-text">Easy-to-Use Tools for Teachers</span>
              </div>
              <div className="feature-item">
                <span className="check-icon">✓</span>
                <span className="feature-text">Interactive Live & Recorded Classes</span>
              </div>
              <div className="feature-item">
                <span className="check-icon">✓</span>
                <span className="feature-text">Custom Quizzes and Tests</span>
              </div>
              <div className="feature-item">
                <span className="check-icon">✓</span>
                <span className="feature-text">Access to Digital Study Material</span>
              </div>
            </div>
          </div>
          
          <div className="why-choose-right">
            <img 
              src="https://educatemisc.s3.ap-south-1.amazonaws.com/educateWebsiteImages/Group.png"
              alt="Teacher illustration"
              className="why-choose-image"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function SellCoursesSection() {
  return (
    <section className="sell-courses-section">
      <div className="container">
        <div className="sell-courses-content">
          <div className="sell-courses-left">
            <img 
              src="https://educatemisc.s3.ap-south-1.amazonaws.com/educateWebsiteImages/Learning.png"
              alt="Course creation illustration"
              className="sell-courses-image"
            />
          </div>
          
          <div className="sell-courses-right">
            <div className="sell-badge">SMART</div>
            <h3 className="sell-courses-title">
              Smart Features for<br />
              Schools
            </h3>
            
            <div className="features-list">
              <div className="feature-item">
                <span className="check-icon">✓</span>
                <span className="feature-text">Easy Access to Digital Classes</span>
              </div>
              <div className="feature-item">
                <span className="check-icon">✓</span>
                <span className="feature-text">Free Learning Resources for Students</span>
              </div>
              <div className="feature-item">
                <span className="check-icon">✓</span>
                <span className="feature-text">Better Teacher–Student Interaction</span>
              </div>
              <div className="feature-item">
                <span className="check-icon">✓</span>
                <span className="feature-text">Detailed analytics</span>
              </div>
              <div className="feature-item">
                <span className="check-icon">✓</span>
                <span className="feature-text">Transparent Progress Tracking</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FeaturesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  const features = [
    {
      icon: '📚',
      title: 'Offline Learning',
      description: 'Learn anytime without internet',
      gradient: 'linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%)'
    },
    {
      icon: '🎯',
      title: 'PSEB Aligned',
      description: 'Curriculum aligned with Punjab School Education Board',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      icon: '🌍',
      title: 'Multi-Language',
      description: 'Supports learning in multiple languages',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    {
      icon: '📈',
      title: 'Progress Tracking',
      description: 'Track performance and growth easily',
      gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'
    },
    {
      icon: '📊',
      title: 'Teacher Dashboard',
      description: 'Tools for teachers to manage classrooms',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    }
  ];

  const totalFeatures = features.length;
  
  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    
    setTimeout(() => {
      setCurrentIndex(prev => {
        const nextIndex = prev + 1;
        return nextIndex >= totalFeatures ? 0 : nextIndex;
      });
      setIsTransitioning(false);
    }, 50);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    
    setTimeout(() => {
      setCurrentIndex(prev => {
        const prevIndex = prev - 1;
        return prevIndex < 0 ? totalFeatures - 1 : prevIndex;
      });
      setIsTransitioning(false);
    }, 50);
  };

  // Auto-play functionality
  React.useEffect(() => {
    const autoPlay = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => clearInterval(autoPlay);
  }, [currentIndex]);

  return (
    <section className="features-carousel-section">
      <div className="carousel-container">
        <div className="carousel-left">
          <h2 className="carousel-heading">Our Features</h2>
          <p className="carousel-subheading">Explore Our Popular Features</p>
          
          <div className="carousel-navigation">
            <button 
              className="carousel-nav-btn carousel-nav-prev"
              onClick={prevSlide}
              disabled={isTransitioning}
            >
              ←
            </button>
            <button 
              className="carousel-nav-btn carousel-nav-next"
              onClick={nextSlide}
              disabled={isTransitioning}
            >
              →
            </button>
          </div>
        </div>
        
        <div className="carousel-right">
          <div className="carousel-track-container">
            <div 
              className="carousel-track"
              style={{ 
                transform: `translateX(-${currentIndex * 270}px)`,
                transition: isTransitioning ? 'transform 0.5s ease-in-out' : 'transform 0.5s ease-in-out'
              }}
            >
              {features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <div 
                    className="feature-card-inner"
                    style={{ background: feature.gradient }}
                  >
                    <div className="feature-icon-container">
                      <span className="feature-icon">{feature.icon}</span>
                    </div>
                    <h3 className="feature-title">{feature.title}</h3>
                    <p className="feature-description">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Dots indicator */}
          <div className="carousel-dots">
            {features.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => {
                  if (!isTransitioning) {
                    setCurrentIndex(index);
                  }
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function AppPromotionSection() {
  return (
    <section className="app-promotion-section">
      <div className="app-promotion-wrapper">
        <div className="container">
          <div className="app-promotion-content">
          <div className="app-promotion-left">
            <img 
              src="https://educatemisc.s3.ap-south-1.amazonaws.com/educateWebsiteImages/slider-2.png"
              alt="Educate App"
              className="app-promotion-image"
            />
          </div>
          
          <div className="app-promotion-right">
            <h2 className="app-promotion-title">Get Our EduConnect Punjab App</h2>
            <p className="app-promotion-description">
              Keep your time on EduConnect Punjab, the best teaching platform available on Android and iOS.
            </p>
            
            <div className="store-buttons">
              <a href="#" className="store-btn app-store-btn">
                <div className="store-icon">
                  <span>🍎</span>
                </div>
                <div className="store-text">
                  <div className="store-small">Download on the</div>
                  <div className="store-large">App Store</div>
                </div>
              </a>
              
              <a href="#" className="store-btn google-play-btn">
                <div className="store-icon">
                  <span>📱</span>
                </div>
                <div className="store-text">
                  <div className="store-small">GET IT ON</div>
                  <div className="store-large">Google Play</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img src="/image/logo.2b96f31d.png" alt="Educate" className="footer-logo-img" />
              <span className="footer-brand-name">EduConnect Punjab</span>
            </div>
            <p className="footer-description">
              The best online classroom platform for teachers and students across Punjab.
            </p>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Features</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Support</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-title">For Teachers</h4>
            <ul className="footer-links">
              <li><a href="#">Create Classes</a></li>
              <li><a href="#">Manage Students</a></li>
              <li><a href="#">Analytics</a></li>
              <li><a href="#">Resources</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4 className="footer-title">Contact</h4>
            <ul className="footer-links">
              <li>support@educonnectpunjab.com</li>
              <li>+91 98765 43210</li>
              <li>Punjab, India</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 EduConnect Punjab. All rights reserved.</p>
          <div className="footer-social">
            <a href="#">📱</a>
            <a href="#">📷</a>
            <a href="#">📺</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="page">
      <Navbar />
      <Hero />
      <StatsSection />
      <ProductSection />
      <WhyChooseSection />
      <SellCoursesSection />
      <FeaturesCarousel />
      <AppPromotionSection />
      <Footer />
    </div>
  )
}
