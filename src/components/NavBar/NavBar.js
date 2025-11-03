import {withRouter, Link} from 'react-router-dom'
import MobileNavigation from './MobileNavigation'
import Navigation from './Navigation'

import classes from './NavBar.Module.css'

const logoUrl =
  'https://res.cloudinary.com/dal6difkc/image/upload/v1761837416/Group_7420_o9f8vd.png'

const NavBar = () => (
  <div className={classes.NavBar}>
    <Link to="/" style={{textDecoration: 'none'}}>
      <div className={classes.LogoContainer}>
        <img src={logoUrl} alt="website logo" className={classes.LogoImage} />
        <h1 className={classes.MainHeading}>Tasty Kitchens</h1>
      </div>
    </Link>
    <Navigation />
    <MobileNavigation />
  </div>
)

export default withRouter(NavBar)
