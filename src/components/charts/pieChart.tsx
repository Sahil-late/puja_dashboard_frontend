import {
    PieChart,
    Pie,
    Tooltip,
    Cell,
    ResponsiveContainer
} from "recharts";
import { gsap } from "gsap";
import { useEffect, useRef } from "react";


const COLORS = [
    "#F59E0B",
    "#16A34A",
    "#3B82F6",
    "#8B5CF6"
];




export default ({data,total}:{data:any,total:number}) => {    
    const totalValEl = useRef(null)
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(totalValEl.current,{
                opacity:0,
                duration:2,
                delay:1
            })
        })
        return () => ctx.revert()
    }, [])

    return <div className='h-full w-full relative'>
        <div className="absolute z-1 w-full h-full top-0 left-0">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="total"
                        nameKey="header"
                        outerRadius='100%'
                        innerRadius='60%'
                        paddingAngle={5}
                        stroke='none'
                    >
                        {data.map((entry:any, index:any) => (
                            <Cell
                                key={entry.header}
                                fill={COLORS[index]}
                            />
                        ))}
                    </Pie>

                    <Tooltip />
                </PieChart>
            </ResponsiveContainer>
        </div>
        <div ref={totalValEl} className="absolute w-full h-full top-0 left-0 flex justify-center items-center">
            <div className="total h-1/2 w-1/2 bg-amber-700  rounded-full flex flex-col justify-center items-center">
                <h2 className='font-extrabold'>{total}</h2>
                <div className='uppercase'>total</div>
            </div>
        </div>

    </div>
}
