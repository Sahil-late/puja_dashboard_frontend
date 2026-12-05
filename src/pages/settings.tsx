import { useState, useEffect } from 'react';
import { Camera, Save } from 'lucide-react';
import { FetchData } from '../utils/fetchData';
import ToastAlert from '../utils/toastAlert'
import Loader from '../components/loader'


const Settings = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [changePass, setChangePass] = useState<boolean>(false)
  const [addAdmin, setAddAdmin] = useState<boolean>(false)
  const [profileData, setProfileData] = useState<any>(null)
  const [name, setName] = useState<String | any>('Admin')
  const [pic, setPic] = useState<any>(null)
  const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size must be less than 5 MB');
        return;
      }
      setImageFile(file);
      setPic(URL.createObjectURL(file));
    }
  };


  const changePassword = async (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget; // Store form reference
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newPassword = formData.get('newPassword') as string;
    const confirmPassword = formData.get('confirmPassword') as string;
    if (confirmPassword !== newPassword) return ToastAlert({ msg: 'Password do not matched', autoClose: 1500, theme: 'auto', type: 'warning' })
    try {
      const res = await FetchData('profile/changePassword', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          password: confirmPassword
        })
      });

      const data = await res.json();

      if (!res.ok) {
        return ToastAlert({ msg: data.msg, autoClose: 1500, theme: 'auto', type: 'error' })
      }

      ToastAlert({ msg: data.msg, autoClose: 1500, theme: 'auto', type: 'success' })
      form.reset();
    } catch (error) {
      console.error(error);
    }
  };



  const addAnotherAdmin = async (e: React.FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget; // Store form reference
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    try {
      const res = await FetchData('admin/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email, password, admin: true
        })
      });

      const data = await res.json();

      if (!res.ok) {
        return ToastAlert({ msg: data.msg, autoClose: 1500, theme: 'auto', type: 'error' })
      }

      ToastAlert({ msg: data.msg, autoClose: 1500, theme: 'auto', type: 'success' })
      form.reset();
    } catch (error) {
      console.error(error);
    }
  };

  const profile = async () => {
    try {
      const res = await FetchData(
        `profile`, {
        method: 'get',
        headers: {
          'Content-Type': 'application/json'
        }
      }
      );
      const result = await res.json();

      if (res.ok) {
        setProfileData(result.profile);
        setName(result.profile.name)
      }
    } catch (error) {
      console.error('Failed to fetch booking trends:', error);
    }
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData();

    formData.append('name', name);

    if (imageFile) {
      formData.append('profilePic', imageFile);
    }
    try {
      const res = await FetchData('profile/update', {
        method: 'PUT',
        body: formData
      });
      const data = await res.json();
      if (res.ok) {
        setProfileData(data.profile);
        setName(data.profile.name);
        setPic('');
        setImageFile(null);
      }

      let msg = data.msg
      if (typeof data === 'string') msg = data
      if (res.ok) ToastAlert({ msg, autoClose: 1000, theme: 'dark', type: 'success' })
      else ToastAlert({ msg, autoClose: 1000, theme: 'dark', type: 'warning' })
      profile()
    } catch (error: any) {
      ToastAlert({ msg: error, autoClose: 1000, theme: 'dark', type: 'error' })
    }
  };

  useEffect(() => {
    profile()
  }, [])


  return (
    <>
      {profileData && profileData.length !== 0 ?
        <div className='h-full w-full flex justify-center items-center'>
          <div className="wrapper h-39/40 w-19/20 flex flex-col">
            {profileData && <div className="profile h-fit w-full bg-yellow-800 rounded-xl text-amber-50 ">

              <div className="header h-fit w-full p-2 ">
                <h1>Settings</h1>
                <p>Manage your account and preferences</p>
              </div>

              <form onSubmit={handleSubmit}>

                <div className="adminInfo h-2/5 w-full flex justify-center items-center">

                  <div className="wrapper h-38/40 w-19/20 border rounded-xl flex flex-col p-3">

                    <p className="heading font-semibold">
                      Admin Profile
                    </p>

                    <div className="adminData flex-1 flex justify-between px-3 items-center">

                      <div className="info w-fit h-full flex items-center gap-3">

                        {/* Profile Picture */}
                        <div className="img h-15 w-15 border rounded-full overflow-hidden flex justify-center items-center">

                          <img
                            src={
                              pic ||
                              (profileData?.profilePic
                                ? `${BACKEND_URI}${profileData?.profilePic}`
                                : '/logo_icon.png')
                            }
                            alt="Admin"
                            className="h-15 w-15 rounded-full object-cover"
                          />

                        </div>

                        <div className="mail">
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="font-semibold outline-none border-b w-36 focus:border-amber-700"
                            placeholder="Admin Name"
                          />

                          <p className="text-sm text-amber-300">
                            {profileData.email}
                          </p>
                        </div>
                      </div>

                      {/* Change Picture */}
                      <label className='border h-fit w-fit p-2 rounded-xl bg-amber-200 text-amber-900 border-amber-100 cursor-pointer flex items-center gap-2'>
                        <Camera size={16} />
                        Change Pic

                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImage}
                          className="hidden"
                        />
                      </label>

                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="bg-amber-800 text-white px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer"
                      >
                        <Save size={16} />
                        Save Changes
                      </button>
                    </div>

                  </div>
                </div>
              </form>

              {/* Other Settings */}
              <div className="changePass p-3 w-full flex gap-2">
                <button onClick={() => setChangePass(!changePass)} className="border p-3 rounded-xl flex-1 bg-amber-900 hover:bg-red-900 cursor-pointer">
                  Change Password <span className={`text-[9px] ${changePass ? 'text-green-400' : 'text-red-200'}`}>({changePass ? 'true' : 'false'})</span>
                </button>
                <button onClick={() => setAddAdmin(!addAdmin)} className="border p-3 rounded-xl flex-1 bg-amber-900 hover:bg-red-900 cursor-pointer">
                  Add Another Admin <span className={`text-[9px] ${addAdmin ? 'text-green-400' : 'text-red-200'}`}>({addAdmin ? 'true' : 'false'})</span>
                </button>
              </div>

            </div>}
            <div className="changePass flex-1 w-full flex justify-center items-center">
              <div className={`wrapper h-38/40 w-full flex justify-center items-center ${!changePass && !addAdmin && 'border rounded-2xl border-amber-200 text-amber-600 bg-amber-950'}`}>

                {
                  changePass ? (
                    <div className="w-full p-6 border rounded-2xl bg-amber-800 text-amber-100">
                      <h2 className="text-xl font-semibold mb-5">
                        Change Password
                      </h2>

                      <form className="flex flex-col gap-4" onSubmit={changePassword}>
                        <div>
                          <label className="block mb-2 text-sm">New Password</label>
                          <input
                            type="password"
                            name="newPassword"
                            placeholder="Enter new password"
                            required
                            minLength={8}
                            maxLength={12}
                            className="w-full p-3 rounded-lg bg-amber-50 text-gray-900 outline-none focus:ring-2 focus:ring-amber-400"
                          />
                        </div>

                        <div>
                          <label className="block mb-2 text-sm">Confirm Password</label>
                          <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm new password"
                            required
                            minLength={8}
                            maxLength={12}
                            className="w-full p-3 rounded-lg bg-amber-50 text-gray-900 outline-none focus:ring-2 focus:ring-amber-400"
                          />
                        </div>

                        <button
                          type="submit"
                          className="bg-amber-900 hover:bg-red-900 p-3 rounded-lg text-white font-semibold border border-amber-300 cursor-pointer"
                        >
                          Update Password
                        </button>
                      </form>
                    </div>
                  ) : addAdmin ? (
                    <div className="w-full p-6 bg-amber-800 text-amber-100 rounded-2xl">
                      <h2 className="text-xl font-semibold mb-5">
                        Add New Admin
                      </h2>

                      <form className="flex flex-col gap-4" onSubmit={addAnotherAdmin}>
                        <div>
                          <label className="block mb-2 text-sm">Email</label>
                          <input
                            type="email"
                            name="email"
                            placeholder="Enter admin email"
                            className="w-full p-3 rounded-lg bg-amber-50 text-gray-900 outline-none focus:ring-2 focus:ring-amber-400"
                          />
                        </div>

                        <div>
                          <label className="block mb-2 text-sm">Password</label>
                          <input
                            type="password"
                            name="password"
                            placeholder="Enter password"
                            className="w-full p-3 rounded-lg bg-amber-50 text-gray-900 outline-none focus:ring-2 focus:ring-amber-400"
                          />
                        </div>

                        <button
                          type="submit"
                          className="bg-amber-900 hover:bg-red-900 p-3 rounded-lg text-white font-semibold border border-amber-300 cursor-pointer"
                        >
                          Create Admin
                        </button>
                      </form>
                    </div>
                  ) : (
                    <div>Space for add another admin or change password</div>
                  )
                }

              </div>
            </div>
          </div>
        </div>
        : <Loader text='Loading Profile' textStyle='text-red-300' loaderStyle={{ color: 'border-t-red-500' }} />}
    </>
  );
};

export default Settings;
