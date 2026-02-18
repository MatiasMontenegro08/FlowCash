import React from 'react'
import './TotalBalance.css'

const TotalBalance = ({totalBalance}) => {
    return (
        <div className='balance-container'>
            <h2>Balance</h2>
            <p className='balance-total'>$ {totalBalance}</p>
        </div>
    )
}

export default TotalBalance