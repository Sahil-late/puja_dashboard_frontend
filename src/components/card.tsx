type card = { style?: string, icon: string, header: string, number: number ,iconStyle?:string}
const Cards = ({ style, icon, header, number,iconStyle }:card) => {
    return (
        <div className={` border flex w-fit gap-2 justify-center items-center p-1 rounded-xl bg-amber-100 ${style}`}>
            <div className={`left h-10 w-10 bg-amber-200 border rounded-full flex justify-center items-center ${iconStyle}`}>
                {!icon?.includes('.') ? icon : <img className='bg-contain h-1/2 w-1/2' src={icon} alt={icon.split('.')[0]}/>}
            </div>
            <div className="right">
                <p className='font-light text-nowrap'>{header}</p>
                <h3 className='font'>{number}</h3>
            </div>
        </div>
    )
}

export default Cards