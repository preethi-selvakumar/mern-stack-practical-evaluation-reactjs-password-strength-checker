import React, { useState } from 'react';
import { FaEye, FaEyeSlash, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const PasswordChecker = () => {
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const checks = [
        { label: "Uppercase letter (A-Z)", regex: /[A-Z]/ },
        { label: "Lowercase letter (a-z)", regex: /[a-z]/ },
        { label: "Number (0-9)", regex: /[0-9]/ },
        { label: "Special Character (@$!%*#?&)", regex: /[@$!%*#?&]/ }
    ];

    const metChecks = checks.filter(c => c.regex.test(password)).length;

    const getStrengthStyles = () => {
        if (password.length === 0) return { label: 'Empty', width: '0%', color: '#a4b0be' };
        if (metChecks <= 1) return { label: 'Weak', width: '33%', color: '#ff4757' };
        if (metChecks <= 3) return { label: 'Medium', width: '66%', color: '#ffa502' };
        return { label: 'Strong', width: '100%', color: '#2ed573' };
    };

    const strength = getStrengthStyles();

    return (
        <div className="pwd-container">
            <h2>Password Strength Checker</h2>

            <div className="input-group">
                <input
                    type={showPassword ? "text" : "password"}
                    className="pwd-input"
                    placeholder="Enter secure password..."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <div className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                </div>
            </div>

            <div className="strength-bar-container">
                <div
                    className="strength-bar"
                    style={{ width: strength.width, backgroundColor: strength.color }}
                ></div>
            </div>

            <p className="strength-text" style={{ color: strength.color }}>
                {strength.label}
            </p>

            <ul className="requirements">
                {checks.map((check, index) => {
                    const isMet = check.regex.test(password);
                    return (
                        <li key={index} className={isMet ? 'met' : 'not-met'}>
                            <span className="status-icon">
                                {isMet ?
                                    <FaCheckCircle color="#27ae60" /> :
                                    <FaTimesCircle color="#eb4d4b" />
                                }
                            </span>
                            {check.label}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export default PasswordChecker;