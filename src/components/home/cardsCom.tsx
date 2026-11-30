import compData from '../../hooks/cardsData'
import CardComp from '../../components/card'
import mapData from '../../utils/cardComp/mapData'

const cardsCom = () => {
    const { data }:any = compData()
    console.log(data)

  return (
    <div className='w-full h-full flex justify-between sm:justify-center sm:gap-x-2 items-center flex-wrap text sm:text-sm text-xs '>
        {data ? (
          data.map((data:any, index:number) => (
            <CardComp key={index} header={mapData[data.header].header} icon={mapData[data.header].logo} number={data.total} iconStyle={mapData[data.header].style} />
          ))
        ) : <span>loading</span>}
    </div>
  )
}

export default cardsCom
