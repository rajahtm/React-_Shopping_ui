import React from 'react'

export const Header = () => {
  return (
    <div className='header'>

      <div className="left"></div>
      <div className="tittle">
         <h2>SHOPPING MALL</h2>
      </div>
          <div className="center">
            <ul>
              <li>men</li>
              <li>women</li>
              <li>children</li>
              <li>beacuty</li>
            </ul>
          </div>
          
              <div className="search">
              <input type="text" placeholder='search' />
            </div>

              <div className="right">
                <div className="signin">
                  sign in /sign out
                </div>
                <div className="cart">
                  cart

                </div>
              </div>
    </div>
  )
}
export default Header