import { createRoot } from 'react-dom/client';
import React from 'react';
import {useForm} from 'react-hook-form';

function Task2(){

  const {register , handleSubmit , formState: {errors}}=useForm();

  const onSubmit=(data)=>{console.log(data)}

  return(
    <>
    <form onSubmit={handleSubmit(onSubmit)}>
      <input style={{marginRight: '10px'}} {...register('email' , {required: 'Email is required'})} type="email" />
      {errors.email && <p style={{color: 'red'}}>{errors.email.message}</p>}
      <input style={{marginRight: '10px'}} {...register('password' , {required: 'Password is required'})} type="password" />
      {errors.password && <p style={{color: 'red'}}>{errors.password.message}</p>}
      <button style={{height: '30px', width: '60px', marginRight: '10px'}} type="submit">Submit</button>
      <button style={{height: '30px', width: '60px'}} type="reset">Reset</button>
    </form>
    </>
  )
}


createRoot(document.getElementById('root')).render(
  <>
  <Task2 />
  </>
)
