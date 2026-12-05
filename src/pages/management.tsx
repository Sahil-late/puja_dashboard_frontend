import { useState, useEffect } from 'react'
import { FetchData } from '../utils/fetchData'
import type { FormEvent } from 'react'
import Loader from '../components/loader'
import ToastAlert from '../utils/toastAlert'


const management = () => {
  const [pujas, setPujas] = useState<any>([])
  const [puja, setPuja] = useState<any>(null)
  const [status, setStatus] = useState<any>('')
  const [form, setForm] = useState({
    name: '', description: '', price: '', status: 'active'
  })


  const fetchPujas = async () => {
    const res = await FetchData('puja');
    const result = await res.json();
    if (result.success) {
      setPujas(result.data);
    }
  };

  const addPuja = async (e: FormEvent<HTMLFormElement>) => {

    e.preventDefault()
    try {
      const res = await FetchData(
        'puja/add',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(form)
        }
      );
      if (res.ok) {
        fetchPujas()
      } 
      const data = await res.json()
      let msg = data.msg
      if (typeof data === 'string') msg = data
      if (res.ok) ToastAlert({ msg, autoClose: 1000, theme: 'dark', type: 'success' })
      else ToastAlert({ msg, autoClose: 1000, theme: 'dark', type: 'warning' })
    } catch (error: any) {
      ToastAlert({ msg: error, autoClose: 1000, theme: 'dark', type: 'error' })
    }
  };

  const updateStatus = async () => {
    try {
      const res = await FetchData(`puja/update?id=${puja._id}&status=${status}`)
      if (res.ok) {
        fetchPujas()
      }
      const data = await res.json()
      let msg = data.msg
      if (typeof data === 'string') msg = data
      if (res.ok) ToastAlert({ msg, autoClose: 1000, theme: 'dark', type: 'success' })
      else ToastAlert({ msg, autoClose: 1000, theme: 'dark', type: 'warning' })
    } catch (error: any) {
      ToastAlert({ msg: error, autoClose: 1000, theme: 'dark', type: 'error' })
    }
  }

  const deletePuja = async (id: string) => {
    try {
      const res = await FetchData(`puja/delete?id=${id}`)
      if (res.ok) {
        fetchPujas()
      }
      const data = await res.json()
      let msg = data.msg
      if (typeof data === 'string') msg = data
      if (res.ok) ToastAlert({ msg, autoClose: 1000, theme: 'dark', type: 'success' })
      else ToastAlert({ msg, autoClose: 1000, theme: 'dark', type: 'warning' })
    } catch (error: any) {
      ToastAlert({ msg: error, autoClose: 1000, theme: 'dark', type: 'error' })
    }
  }
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  useEffect(() => {
    fetchPujas()
  }, [])

  return (
    <>
      {pujas && pujas.length !== 0 ?
        <div className='w-full h-full font-serif flex justify-center items-center'>
          <div className="wrapper h-39/40 w-19/20">
            <div className="h-1/10 w-full text-xs flex justify-center rounded-2xl items-center bg-amber-400 border">
              <div className="left h-full flex flex-col justify-center ">
                <h1 className='font-bold text-xl'>Puja Management</h1>
                <p>manage temple pujas and their details</p>
              </div>
            </div>
            <div className="h-1/4 w-full flex justify-center items-center">
              <div className="h-36/40 w-full">
                <div className="flex-1 h-full w-full overflow-x-auto">
                  <table className="w-full text-xs text-left whitespace-nowrap text-[9px]">
                    <thead className="bg-gray-50 text-gray-700 ">
                      <tr>
                        <th className="px-3 py-2 font-semibold">Puja Name</th>
                        <th className="px-3 py-2 font-semibold">Description</th>
                        <th className="px-3 py-2 font-semibold">Price</th>
                        <th className="px-3 py-2 font-semibold">Status</th>
                        <th className="px-3 py-2 font-semibold">Action</th>
                      </tr>
                    </thead>

                    <tbody className='bg-gray-700'>
                      {pujas.length !== 0 && pujas.map((puja: any) => (
                        <tr
                          key={puja._id}
                          className="border-b border-gray-100 hover:bg-gray-900 transition-colors"
                        >
                          <td className="px-3 py-2 font-medium text-orange-600">
                            {puja.name}
                          </td>
                          <td className="px-3 py-2 font-medium text-orange-600">
                            {puja.description}
                          </td>

                          <td className="px-3 py-2 text-gray-100">
                            {puja.price}
                          </td>

                          <td className="px-3 py-2 text-gray-300">
                            {puja.status}
                          </td>

                          <td className="px-3 py-2 font-medium flex gap-2">
                            <button onClick={() => setPuja(puja)} className='bg-amber-800 p-0.5 rounded-full cursor-pointer'>👀</button>
                            <button onClick={() => deletePuja(puja._id)} className="delete bg-green-500 rounded-full p-0.5 cursor-pointer">❌</button>
                          </td>

                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="details h-2/5 w-full p-2 text-xs sm:text-md flex justify-center items-center border">
              {puja ? <div className='h-full w-full bg-amber-900 text-amber-100'>
                <div className="upper w-full h-8/10 flex flex-col justify-around  ">
                  <div className="sec1 flex justify-around items-center">
                    <div className="id">
                      <p className='text-amber-400'>Id</p>
                      <h1 className='text-xl'>{puja?._id.slice(0, 7)}....</h1>
                    </div>
                    <div className={`status px-2 py-1 rounded-full text-[10px] font-medium ${puja.status === "active"
                      ? "bg-green-100 text-green-700"
                      : "bg-orange-100 text-orange-700"
                      }`}>
                      {puja.status}
                    </div>
                  </div>
                  <div className="puja flex justify-center gap-20 items-center">
                    <div>
                      <p>Puja Name</p>

                    </div>
                    <div >
                      {puja.name}
                    </div>

                  </div>
                  <div className="description flex justify-center gap-20 items-center">
                    <div className="devotee">
                      <p>description</p>

                    </div>
                    <div >
                      {puja.description}
                    </div>

                  </div>
                  <div className="price flex justify-center gap-20 items-center">
                    <div >
                      <p>Price</p>

                    </div>
                    <div >
                      {puja.price}
                    </div>

                  </div>

                </div>


                <div className="lowwer h-2/10 flex flex-col justify-around px-2 bg-amber-800 text-amber-50">
                  <div className="status">
                    Status Update
                  </div>
                  <div className="updateStatus flex justify-between">
                    <div className="statuses flex gap-4">
                      {["active", "inactive"].map(item => (
                        <div key={item} className="status flex gap-2 items-center">
                          <label htmlFor={item} className={`px-2 rounded-2xl ${item === 'active' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'} cursor-pointer`}>{item}</label>
                          <input

                            type="radio"
                            name="status"
                            value={item}
                            id={item}
                            checked={status === item}
                            onChange={(e) => setStatus(e.currentTarget.value)}
                          />
                        </div>
                      ))}
                    </div>
                    <button onClick={updateStatus} className='bg-blue-400 p-1 px-2 text-amber-400 rounded-2xl cursor-pointer'>
                      Update Status
                    </button>
                  </div>
                </div>

              </div> :
                <div className="space text-amber-200 text-2xl uppercase">
                  space for edit puja...
                </div>
              }
            </div>
            <form onSubmit={(e) => addPuja(e)} className="h-1/4 flex justify-center items-center">
              <div className="h-36/40 border w-full flex flex-col justify-center  gap-2">
                <div className="puja_name flex justify-center gap-4 items-center">
                  <div className="w-3/4 flex">
                    <label htmlFor="name">Puja Name</label>
                    <input onChange={handleChange} className='outline-0 border-b-2 flex-1 px-2' type="text" id='name' name='name' required />
                  </div>
                </div>
                <div className="description flex justify-center gap-4 items-center">
                  <div className="w-3/4 flex">
                    <label htmlFor="description">Description</label>
                    <input onChange={handleChange} className='outline-0 border-b-2 flex-1 px-2' type="text" id='description' name='description' required />
                  </div>
                </div>
                <div className="price_and_status flex justify-center gap-4 items-center ">
                  <div className="wrapper w-3/4 flex justify-between">
                    <div className="price">
                      <label htmlFor="price">Price</label>
                      <input onChange={handleChange} className='outline-0 border-b-2 flex-1 px-2' type="number" id='price' name='price' min={1500}
                        max={5000} required />
                    </div>
                    <div className="status">
                      <select onChange={handleChange} name="status" id="status" >
                        <option value="active">active</option>
                        <option value="inactive">inactive</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="btn flex justify-center items-center">
                  <button type='submit' className='w-3/4 border bg-amber-300 text-amber-800 cursor-pointer'>Add</button>
                </div>
              </div>
            </form>
          </div>
        </div>
        : <Loader text='Loading Pujas' textStyle='text-red-300' loaderStyle={{ color: 'border-t-red-500' }} />}
    </>
  )
}

export default management