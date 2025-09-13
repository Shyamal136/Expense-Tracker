import React, { useContext, useState } from 'react'
import AuthLayout from '../../components/layouts/AuthLayout'
import Input from '../../components/Inputs/Input';
import { Link, useNavigate } from 'react-router-dom';
import { validateEmail } from '../../utils/helper';
import ProfilePhoto from '../../components/Inputs/ProfilePhoto';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { UserContext } from '../../context/UserContext';
import uploadImage from '../../utils/uploadImage';

const Signup = () => {

  const [profilepic , setprofilepic] = useState(null);
  const [fullname , setfullname] = useState('');
  const [email, setemail] = useState('');
  const [password, setpasswaord] = useState('');

  const { updateUser } = useContext(UserContext);

  const [error, seterror] = useState('');

  const navigate = useNavigate();

  const handlesignup = async (e) => {
    e.preventDefault();

    let profileImageUrl = "";

    if(!fullname){
      seterror("Please enter your name");
      return;
    }

    if(!validateEmail(email)){
      seterror("Enter correct email");
      return;
    }

    if(!password){
      seterror("Enter your password");
      return;
    }

    seterror("");

    //signup api call
    try {
      // Upload image if present
        if (profilepic){
            // console.log("Uploading file:", profilepic);
            const imguploadRes = await uploadImage(profilepic);
            // console.log("Upload response:", imguploadRes);
            profileImageUrl = imguploadRes.imageUrl || "";
        }
        console.log("📦 Sending to register:", {
          fullname: fullname,
          email: email,
          password: password,
          profileImageUrl: profileImageUrl
        });
      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        fullname,
        email,
        password,
        profileImageUrl
      });
      // console.log("theek");
      console.log(response);
      const { token, user } = response.data;

      if(token){
        localStorage.setItem("token", token);
        updateUser(user);
        navigate("/dashboard");
      }
    } catch (error){
      if(error.response && error.response.data.message){
        seterror(error.response.data.message);
      } else {
        seterror("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <AuthLayout>
      <div className='lg:w-[100%] h-auto md:h-full mt-10 md:mt-10 flex flex-col justify-center'>
        <h3 className='text-xl font-semibold text-black '>Create an Account</h3>
          <p className='text-xs text-slate-700 mt-[5px] mb-6'>
              Join us today by entering your details below.
          </p>
          <form onSubmit={handlesignup}>

            <ProfilePhoto image = {profilepic} setImage={setprofilepic} />

            <div className=''>
                <Input
                  value = {fullname}
                  onChange={({target})=> {setfullname(target.value)}}
                  label='Full Name'
                  placeholder='Enter your full name'
                  type='text'
                />

                <Input 
                  type="text"
                  value={email}
                  onChange={({target})=> {setemail(target.value)}}
                  label="Email Address"
                  placeholder='example@email.com'
                />
                <Input 
                  type="password"
                  value={password}
                  onChange={({target})=> {setpasswaord(target.value)}}
                  label="Password"
                  placeholder='Min 8 Characters'
                />

                {error && <p className='text-red-500 text-xs pb-2.5'>{error}</p>}
                
                <button type='submit' className='btn-primary'>
                  Sign Up
                </button>
      
                <p className='text-[13px] text-slate-800 mt-3'>
                  Already have an account?{' '} <Link to='/login' className='font-medium text-primary underline'>Login</Link>
                </p>
            </div>
          </form>
        
      </div>
    </AuthLayout>
  )
}

export default Signup
