import { useEffect, useState } from 'react'
import { heroSlides } from '../data'
import './Hero.css'

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, 5200)
    return () => clearInterval(interval)
  }, [])

  const changeSlide = (index) => {
    setActiveSlide((index + heroSlides.length) % heroSlides.length)
  }

  return (
    // <section id="home" className="hero-section container-fluid px-0">
    //   <div className="row align-items-center gy-5">
    <section id="home" className="hero-section">
        {/* <div className="col-lg-6"> */}
        <div className="hero-left">
          <div className="hero-copy">
            <span className="eyebrow">Premium Pet Essentials</span>
            <h1>Everything Your Pet Needs</h1>
            <p className="hero-text">
              Premium food, toys, grooming products, and care essentials for your beloved pets.
            </p>
            <div className="hero-actions">
              <a href="#featured" className="button button-primary">
                Shop Now
              </a>
              <a href="#shop" className="button button-secondary">
                Learn More
              </a>
            </div>
            <div className="hero-stats">
              <div>
                <strong>5K+</strong>
                <span>Happy pets</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>Support</span>
              </div>
              <div>
                <strong>Free</strong>
                <span>Shipping over $50</span>
              </div>
            </div>
          </div>
        </div>

        {/* <div className="col-lg-6"> */}
        <div className="hero-right">
          <div className="hero-carousel">
            <div className="carousel-window">
              {heroSlides.map((slide, index) => (
                <article key={slide.label} className={`slide ${index === activeSlide ? 'active' : ''}`}>
                  <img src={slide.image} alt={slide.label} />
                  <div className="slide-overlay">
                    <div className="slide-badge">{slide.label}</div>
                    <h2>{slide.title}</h2>
                    <p>{slide.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="carousel-controls">
              <button type="button" onClick={() => changeSlide(activeSlide - 1)} aria-label="Previous slide">
                ‹
              </button>
              <button type="button" onClick={() => changeSlide(activeSlide + 1)} aria-label="Next slide">
                ›
              </button>
            </div>

            <div className="carousel-dots" aria-label="Slide navigation">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === activeSlide ? 'active' : ''}`}
                  onClick={() => changeSlide(index)}
                  aria-label={`Show slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
     
    </section>
  )
}
