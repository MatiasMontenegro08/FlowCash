import React from 'react'

const AccountData = ({account}) => {
    return (
        <div key={account.id} className='account-data'>
            <p>{account.name}</p>
            <p>$ {account.balance}</p>
        </div>
    )
}

export default AccountData
