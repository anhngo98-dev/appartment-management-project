/**
 * API Integration Layer
 * Uses same-origin /api routes when deployed to Vercel.
 */

const API_BASE = '/api';
let authToken = localStorage.getItem('token') || null;
