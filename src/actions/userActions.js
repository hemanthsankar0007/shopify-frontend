import {
    loginFail,
    loginRequest, 
    loginSuccess, 
    clearError,
    registerFail,
    registerRequest,
    registerSuccess,
    loadUserRequest,
    loadUserSuccess,
    loadUserFail,
    logoutSuccess,
    logoutFail,
    updateProfileRequest,
    updateProfileSuccess,
    updateProfileFail,
    updatePasswordRequest,
    updatePasswordSuccess,
    updatePasswordFail,
    forgotPasswordRequest,
    forgotPasswordSuccess,
    forgotPasswordFail,
    resetPasswordRequest,
    resetPasswordSuccess,
    resetPasswordFail
} from '../slices/authSlice';

import {
    usersRequest,
    usersSuccess,
    usersFail,
    userRequest,
    userSuccess,
    userFail,
    deleteUserRequest,
    deleteUserSuccess,
    deleteUserFail,
    updateUserRequest,
    updateUserSuccess,
    updateUserFail

} from '../slices/userSlice'
import axios from 'axios';

const getErrorMessage = (error) => error?.response?.data?.message || error?.message || 'Something went wrong';

/**
 * Login User
 */
export const login = (email, password) => async (dispatch) => {
    try {
        dispatch(loginRequest());
        
        const { data } = await axios.post(
            '/api/v1/login',
            { email, password }
        );
        
        dispatch(loginSuccess(data));
    } catch (error) {
        dispatch(loginFail(getErrorMessage(error)));
    }
};

export const clearAuthError = () => (dispatch) => {
    dispatch(clearError())
}

/**
 * Register New User
 */
export const register = (userData) => async (dispatch) => {
    try {
        dispatch(registerRequest());
        
        const config = {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        };
        
        const { data } = await axios.post(
            '/api/v1/register',
            userData,
            config
        );
        
        dispatch(registerSuccess(data));
    } catch (error) {
        dispatch(registerFail(getErrorMessage(error)));
    }
};

/**
 * Load User Profile
 */
export const loadUser = () => async (dispatch) => {
    try {
        dispatch(loadUserRequest());
        
        const { data } = await axios.get('/api/v1/me');
        
        dispatch(loadUserSuccess(data));
    } catch (error) {
        dispatch(loadUserFail(getErrorMessage(error)));
    }
};

/**
 * Logout User
 */
export const logout = () => async (dispatch) => {
    try {
        await axios.get('/api/v1/logout');
        
        dispatch(logoutSuccess());
    } catch (error) {
        dispatch(logoutFail(getErrorMessage(error)));
    }
};

/**
 * Update User Profile
 */
export const updateProfile = (userData) => async (dispatch) => {
    try {
        dispatch(updateProfileRequest());
        
        const config = {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        };
        
        const { data } = await axios.put(
            '/api/v1/profile/update',
            userData,
            config
        );
        
        dispatch(updateProfileSuccess(data));
    } catch (error) {
        dispatch(updateProfileFail(getErrorMessage(error)));
    }
};

/**
 * Update User Password
 */
export const updatePassword = (passwords) => async (dispatch) => {
    try {
        dispatch(updatePasswordRequest());
        
        const { data } = await axios.put(
            '/api/v1/password/change',
            passwords
        );
        
        dispatch(updatePasswordSuccess(data));
    } catch (error) {
        dispatch(updatePasswordFail(getErrorMessage(error)));
    }
};

/**
 * Forgot Password - Send Reset Email
 */
export const forgotPassword = (email) => async (dispatch) => {
    try {
        dispatch(forgotPasswordRequest());
        
        const { data } = await axios.post(
            '/api/v1/password/forgot',
            { email }
        );
        
        dispatch(forgotPasswordSuccess(data));
    } catch (error) {
        dispatch(forgotPasswordFail(getErrorMessage(error)));
    }
};

/**
 * Reset Password
 */
export const resetPassword = (token, passwords) => async (dispatch) => {
    try {
        dispatch(resetPasswordRequest());
        
        const { data } = await axios.post(
            `/api/v1/password/reset/${token}`,
            passwords
        );
        
        dispatch(resetPasswordSuccess(data));
    } catch (error) {
        dispatch(resetPasswordFail(getErrorMessage(error)));
    }
};

export const getUsers =  () => async (dispatch) => {

    try {
        dispatch(usersRequest())
        const { data }  = await axios.get('/api/v1/admin/users');
        dispatch(usersSuccess(data))
    } catch (error) {
        dispatch(usersFail(getErrorMessage(error)))
    }

}

export const getUser = id => async (dispatch) => {

    try {
        dispatch(userRequest())
        const { data }  = await axios.get(`/api/v1/admin/user/${id}`);
        dispatch(userSuccess(data))
    } catch (error) {
        dispatch(userFail(getErrorMessage(error)))
    }

}

export const deleteUser = id => async (dispatch) => {

    try {
        dispatch(deleteUserRequest())
        await axios.delete(`/api/v1/admin/user/${id}`);
        dispatch(deleteUserSuccess())
    } catch (error) {
        dispatch(deleteUserFail(getErrorMessage(error)))
    }

}

export const updateUser = (id, formData) => async (dispatch) => {

    try {
        dispatch(updateUserRequest())
        const config = {
            headers: {
                'Content-type': 'application/json'
            }
        }
        await axios.put(`/api/v1/admin/user/${id}`, formData, config);
        dispatch(updateUserSuccess())
    } catch (error) {
        dispatch(updateUserFail(getErrorMessage(error)))
    }

}