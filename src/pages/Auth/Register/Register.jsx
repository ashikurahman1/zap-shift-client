import { useForm } from 'react-hook-form';
import { FcGoogle } from 'react-icons/fc';
import { Link, useLocation, useNavigate } from 'react-router';
import useAuth from '../../../hooks/useAuth';
import axios from 'axios';
import useAxiosSecure from '../../../hooks/useAxiosSecure';

const Register = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();
  const from = location.state?.from?.pathname || '/';

  const { registerUser, loginWithGoogle, updateUserProfile } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const handleRegister = data => {
    const profileImg = data.photo[0];

    registerUser(data.email, data.password)
      .then(result => {
        const formData = new FormData();
        formData.append('image', profileImg);
        const imageAPIUrl = `https://api.imgbb.com/1/upload?&key=${
          import.meta.env.VITE_IMGBB_API
        }`;
        axios.post(imageAPIUrl, formData).then(res => {
          const photoURL = res.data.data.url;
          // create user in DB
          const userInfo = {
            email: data.email,
            displayName: data.name,
            photoURL: photoURL,
          };
          axiosSecure.post('/users', userInfo).then(res => {
            if (res.data.insertedId) {
              console.log('user created on DB');
            }
          });
          // Update user
          const userProfile = {
            displayName: data.name,
            photoURL: photoURL,
          };
          updateUserProfile(userProfile)
            .then(() => {
              navigate(from, { replace: true });
            })
            .catch(err => console.log('profile update failed'));
        });
      })
      .catch(err => console.error(err.message));

    console.log(data);
  };

  const handleLoginWithGoogle = () => {
    loginWithGoogle()
      .then(result => {
        const userInfo = {
          email: result.user.email,
          displayName: result.user.displayName,
          photoURL: result.user.photoURL,
        };
        axiosSecure.post('/users', userInfo).then(res => {
          console.log('user data has been store', res.data);

          navigate(from, { replace: true });
        });
      })
      .catch(err => {
        console.error(err);
      });
  };
  return (
    <div className="bg-white p-5 lg:p-10">
      <h2 className="text-3xl lg:text-5xl font-semibold mb-3">
        Create an Account
      </h2>
      <p className="text-xl font-semibold mb-5">Register with ZapShift</p>
      <form
        onSubmit={handleSubmit(handleRegister)}
        className="flex flex-col gap-4"
      >
        <div>
          <input
            {...register('photo', { required: true })}
            type="file"
            placeholder="Your Photo"
            className="file-input"
          />
        </div>
        <div>
          <label>Name</label>
          <input
            {...register('name', { required: true })}
            type="text"
            placeholder="Name"
            className="input w-full mt-2"
          />
        </div>
        <div>
          <label>Email</label>
          <input
            {...register('email', { required: true })}
            type="email"
            placeholder="Email"
            className="input w-full mt-2"
          />
          {errors.email?.type === 'required' && (
            <p className="text-red-500">Email is required</p>
          )}
        </div>
        <div>
          <label>Password</label>
          <input
            {...register('password', {
              required: true,
              minLength: 6,
              // pattern: /^[A-Za-z]+$/i,
            })}
            type="password"
            placeholder="Password"
            className="input w-full mt-2"
          />
          {errors.password?.type === 'required' && (
            <p className="text-red-500 mt-1">Password is required</p>
          )}
          {errors.password?.type === 'minLength' && (
            <p className="text-red-500 mt-1">
              Password must be 6 character or more
            </p>
          )}
        </div>
        <button className="btn btn-primary w-full text-neutral-900">
          Register
        </button>
        <p>
          Already have an account?{' '}
          <Link to="/login" className="text-primary">
            Login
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

export default Register;
