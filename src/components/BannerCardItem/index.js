import './index.css'

const BannerCardItem = props => {
  const {bannerCardsList} = props
  const {headerText, description, className} = bannerCardsList
  return (
    <li className={`container ${className}`}>
      <div>
        <h1 className="heading">{headerText}</h1>
        <p>{description}</p>
        <button className="button">show more</button>
      </div>
    </li>
  )
}

export default BannerCardItem
