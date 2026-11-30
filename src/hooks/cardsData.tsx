import { useEffect, useState } from 'react'
import { FetchData } from '../utils/fetchData'

const cardsData = () => {
    const [data, setData] = useState<any>({})
    useEffect(() => {
        async function fetchData():Promise<any>{
            try {
                const res = await FetchData('bookings/cardsData')
                const d = await res.json()
                const result: any = []                
                if (!d.data || d?.data.length === 0) return
                for (let key in d.data[0]) {
                    result.push({ header: key, total: d.data[0][key] })
                }
                if(res.ok) setData(() => {
                    return { msg: d.msg, data: result }
                })
            } catch (err) {
                console.error(err)
            }
        }
        fetchData()
    }, [])

    return data
}

export default cardsData