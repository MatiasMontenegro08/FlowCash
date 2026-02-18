import React from 'react'
import TotalBalance from '../totalbalance/TotalBalance.jsx'
import UserAccounts from '../useraccounts/UserAccounts'
import './MainInfo.css'

const MainInfo = () => {
    // Simulación de datos de cuentas del usuario, luego se reemplazará con datos reales y se borra.
    const accountsList = [
        { id: 1, name: 'Banco Nación', balance: 500 },
        { id: 2, name: 'Mercado Pago', balance: 300 },
        { id: 3, name: 'Efectivo', balance: 200 }
    ]
    return (
        <main className='main-info'>
            <TotalBalance totalBalance={1000} />
            <UserAccounts accounts={accountsList} />
        </main>
    )
}

export default MainInfo
