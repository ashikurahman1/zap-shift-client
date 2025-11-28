import { useForm } from 'react-hook-form';
import { FcGoogle } from 'react-icons/fc';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import useAuth from '../../../hooks/useAuth';

const Login = () => {
  const { signInUser, loginWithGoogle } = useAuth();

  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || '/';
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleLogin = data => {
    signInUser(data.email, data.password)
      .then(result => {
        console.log(result, 'Login Success');
        navigate(from, { replace: true });
      })
      .catch(error => {
        console.error(error);
      });
  };

  const handleLoginWithGoogle = () => {
    loginWithGoogle()
      .then(result => {
        console.log('Google login success', result.user);
        navigate(from, { replace: true });
      })
      .catch(err => {
        console.error(err);
      });
  };
  return (
    <div className="bg-white p-5 lg:p-10">
      <h2 className="text-3xl lg:text-5xl font-semibold mb-3">Welcome Back</h2>
      <p className="text-xl font-semibold mb-5">Login with ZapShift</p>
      <form
        onSubmit={handleSubmit(handleLogin)}
        className="flex flex-col gap-4"
      >
        <div>
          <label>Email</label>
          <input
            {...register('email', { required: true })}
            type="email"
            placeholder="Email"
            className="input w-full mt-2"
          />
          {errors?.email?.type === 'required' && (
            <p className="text-red-500 mt-1">Email must required</p>
          )}
        </div>
        <div>
          <label>Password</label>
          <input
            {...register('password', {
              required: 'Password is required',
              minLength: {
                value: 6,
                message: 'Password must be at least 6 characters',
              },
            })}
            type="password"
            placeholder="Password"
            className="input w-full mt-2"
          />
          {errors?.password && (
            <p className="text-red-500 mt-1">{errors.password.message}</p>
          )}
        </div>
        <Link to={'/'} className="text-primary underline">
          Forget Password?
        </Link>
        <button className="btn btn-primary w-full text-neutral-900">
          Login
        </button>
        <p>
          Don't have any account?{' '}
          <Link to="/register" className="text-primary">
            Register
          </Link>
        </p>
        <p className="text-center">Or</p>
        <button onClick={handleLoginWithGoogle} className="btn">
          <FcGoogle size={25} />
          Continue with google
        </button>
      </form>
    </div>
  );
};

export default Login;
