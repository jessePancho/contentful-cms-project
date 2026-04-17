import React from 'react'
import heroImg from './assets/hero.svg'

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-center">
        <div className="hero-title">
          <h1>Contentful CMS</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque enim
            perspiciatis quae aliquid ducimus, recusandae quisquam eius
            distinctio quibusdam accusantium tempore in repellendus porro?
            Voluptates numquam quidem facilis, dolorem ut, ad nulla, architecto
            ab repellendus molestiae maiores omnis facere non. Ullam officia
            inventore dicta mollitia recusandae? Corporis animi incidunt natus?
          </p>
        </div>
        <div className="img-container">
          <img className="img" src={heroImg} alt="women and the browser" />
        </div>
      </div>
    </section>
  )
}

export default Hero
