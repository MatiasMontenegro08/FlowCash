import React from 'react'
import AccountData from './AccountData'
import './UserAccounts.css'

const UserAccounts = ({accounts}) => {
    return (
        <div className='accounts-container'>
            {accounts.map(account => (
                <AccountData account={account} />
            ))}
        </div>
    )
}

export default UserAccounts