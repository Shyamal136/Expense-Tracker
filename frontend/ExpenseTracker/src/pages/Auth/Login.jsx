import React, { useContext, useState } from 'react'
import AuthLayout from '../../components/layouts/AuthLayout'
import Input from '../../components/Inputs/Input';
import { Link, useNavigate } from 'react-router-dom';
import { validateEmail } from '../../utils/helper';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { UserContext } from '../../context/UserContext';

const Login = () => {
  const [email, setemail] = useState('');
  const [password, setpasswaord] = useState('');
  const [error, seterror] = useState('');

  const { updateUser } = useContext(UserContext);

 const navigate = useNavigate();
  // handle submit
  const handlesubmit = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      seterror("Please Enter a valid Email Address");
      return;
    }
    if (!password) {
      seterror("Please enter the password");
      return;
    }
    seterror("");

    //Login API call
    try {
      
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, { email, password});
      const { token, user} = response.data;
      if(token){
        localStorage.setItem("token", token);
        updateUser(user);
        navigate("/dashboard");
      }
    } catch (error) {
      if(error.response && error.response.data.message){
        seterror(error.response.data.message);
      }
      else {
        seterror("Something went wrong. Please try again.");
      }
    }
  }

  return (
    <AuthLayout>
      <div className='lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center'>
        <h3 className='text-xl font-semibold text-black'>Welcome back</h3>
        <p className='text-xs text-slate-700 mt-[5px] mb-6'>Please enter your details to log in</p>

        <form onSubmit={handlesubmit}>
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
            LOGIN
          </button>

          <p className='text-[13px] text-slate-800 mt-3'>
            Don't have an account?{' '} <Link to='/signup' className='font-medium text-primary underline'>SignUp</Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  )
}

export default Login
