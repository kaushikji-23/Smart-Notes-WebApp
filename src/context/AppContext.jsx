import { useCallback, useEffect, useReducer, useState } from "react";
import { AppContext } from "./AppContextObject";
import { DEMO_USER, INITIAL_NOTES } from "../utils/constants";
import {
  genId,
  getDemoUser,
  getStoredUsers,
  persist,
  restore,
  saveDemoUser,
  saveStoredUsers,
} from "../utils/helpers";

const initialState = {
  auth: { user: null, token: null, loading: false, error: null },
  notes: { list: [], loading: false, error: null },
  profile: { data: null, loading: false },
  ui: { dark: false, toast: null, sidebarOpen: true, view: "grid" },
};

function reducer(state, action) {
  switch (action.type) {
    case "AUTH_LOADING":
      return { ...state, auth: { ...state.auth, loading: true, error: null } };
    case "AUTH_SUCCESS":
      return {
        ...state,
        auth: {
          user: action.user,
          token: action.token,
          loading: false,
          error: null,
        },
        profile: { data: action.user, loading: false },
      };
    case "AUTH_ERROR":
      return {
        ...state,
        auth: { ...state.auth, loading: false, error: action.error },
      };
    case "AUTH_CLEAR_ERROR":
      return {
        ...state,
        auth: { ...state.auth, error: null },
      };
    case "AUTH_LOGOUT":
      return {
        ...state,
        auth: initialState.auth,
        profile: initialState.profile,
        notes: initialState.notes,
      };
    case "NOTES_SET":
      return { ...state, notes: { list: action.notes, loading: false, error: null } };
    case "NOTE_ADD":
      return {
        ...state,
        notes: { ...state.notes, list: [action.note, ...state.notes.list] },
      };
    case "NOTE_UPDATE":
      return {
        ...state,
        notes: {
          ...state.notes,
          list: state.notes.list.map((n) =>
            n.id === action.note.id ? action.note : n,
          ),
        },
      };
    case "NOTE_DELETE":
      return {
        ...state,
        notes: {
          ...state.notes,
          list: state.notes.list.filter((n) => n.id !== action.id),
        },
      };
    case "PROFILE_UPDATE":
      return {
        ...state,
        profile: { data: action.data, loading: false },
        auth: { ...state.auth, user: action.data },
      };
    case "TOGGLE_DARK":
      return { ...state, ui: { ...state.ui, dark: !state.ui.dark } };
    case "SET_TOAST":
      return { ...state, ui: { ...state.ui, toast: action.toast } };
    case "TOGGLE_SIDEBAR":
      return { ...state, ui: { ...state.ui, sidebarOpen: !state.ui.sidebarOpen } };
    case "SET_VIEW":
      return { ...state, ui: { ...state.ui, view: action.view } };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const saved = restore();
  const [state, dispatch] = useReducer(reducer, {
    ...initialState,
    auth: saved?.auth || initialState.auth,
    notes: saved?.notes || initialState.notes,
    profile: saved?.profile || initialState.profile,
    ui: { ...initialState.ui, dark: saved?.ui?.dark || false },
  });
  const [route, setRoute] = useState(state.auth.token ? "dashboard" : "login");

  useEffect(() => {
    persist({
      auth: state.auth,
      notes: state.notes,
      profile: state.profile,
      ui: { dark: state.ui.dark },
    });
  }, [state]);

  useEffect(() => {
    if (!state.ui.toast) return undefined;
    const timeout = setTimeout(
      () => dispatch({ type: "SET_TOAST", toast: null }),
      3500,
    );
    return () => clearTimeout(timeout);
  }, [state.ui.toast]);

  const toast = useCallback(
    (msg, type = "success") => dispatch({ type: "SET_TOAST", toast: { msg, type } }),
    [],
  );

  const login = useCallback(
    async (email, password) => {
      dispatch({ type: "AUTH_LOADING" });
      await new Promise((resolve) => {
        setTimeout(resolve, 800);
      });
      const savedUsers = getStoredUsers();
      const allUsers = [getDemoUser(), ...savedUsers];
      const user = allUsers.find(
        (u) => u.email === email && u.password === password,
      );

      if (!user) {
        dispatch({ type: "AUTH_ERROR", error: "Invalid email or password." });
        return;
      }

      const token = "tok_" + Math.random().toString(36).slice(2);
      dispatch({ type: "AUTH_SUCCESS", user, token });
      const savedNotes = JSON.parse(localStorage.getItem(`notes_${user.id}`) || "null");
      dispatch({ type: "NOTES_SET", notes: savedNotes || INITIAL_NOTES });
      toast("Welcome back, " + user.name.split(" ")[0] + "!");
      setRoute("dashboard");
    },
    [toast],
  );

  const signup = useCallback(
    async (name, email, password) => {
      dispatch({ type: "AUTH_LOADING" });
      await new Promise((resolve) => {
        setTimeout(resolve, 800);
      });
      const savedUsers = getStoredUsers();
      const demoUser = getDemoUser();

      if (email === demoUser.email || savedUsers.find((u) => u.email === email)) {
        dispatch({ type: "AUTH_ERROR", error: "Email already registered." });
        return;
      }

      const newUser = {
        id: "u" + genId(),
        name,
        email,
        password,
        avatar: null,
        bio: "",
        joinedAt: new Date().toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        }),
      };

      savedUsers.push(newUser);
      saveStoredUsers(savedUsers);

      const token = "tok_" + Math.random().toString(36).slice(2);
      dispatch({ type: "AUTH_SUCCESS", user: newUser, token });
      dispatch({ type: "NOTES_SET", notes: [] });
      toast("Account created! Welcome, " + name.split(" ")[0] + "!");
      setRoute("dashboard");
    },
    [toast],
  );

  const forgotPassword = useCallback(
    async (email) => {
      dispatch({ type: "AUTH_LOADING" });
      await new Promise((resolve) => {
        setTimeout(resolve, 800);
      });

      const normalizedEmail = email.trim().toLowerCase();
      const tempPassword = "temp" + Math.random().toString(36).slice(2, 8);
      const demoUser = getDemoUser();

      if (demoUser.email.toLowerCase() === normalizedEmail) {
        saveDemoUser({ ...demoUser, password: tempPassword });
        dispatch({ type: "AUTH_CLEAR_ERROR" });
        toast("Temporary password created for demo account.", "info");
        return { ok: true, tempPassword, userName: demoUser.name };
      }

      const savedUsers = getStoredUsers();
      const userIndex = savedUsers.findIndex(
        (user) => user.email.toLowerCase() === normalizedEmail,
      );

      if (userIndex === -1) {
        dispatch({ type: "AUTH_ERROR", error: "No account found for that email." });
        return { ok: false };
      }

      const updatedUsers = [...savedUsers];
      updatedUsers[userIndex] = {
        ...updatedUsers[userIndex],
        password: tempPassword,
      };
      saveStoredUsers(updatedUsers);
      dispatch({ type: "AUTH_CLEAR_ERROR" });
      toast("Temporary password generated successfully.", "info");
      return {
        ok: true,
        tempPassword,
        userName: updatedUsers[userIndex].name,
      };
    },
    [toast],
  );

  const logout = useCallback(() => {
    if (state.auth.user) {
      localStorage.setItem(
        `notes_${state.auth.user.id}`,
        JSON.stringify(state.notes.list),
      );
    }
    dispatch({ type: "AUTH_LOGOUT" });
    setRoute("login");
    toast("Logged out successfully.", "info");
  }, [state.auth.user, state.notes.list, toast]);

  const addNote = useCallback(
    (title, content, tags) => {
      const note = {
        id: genId(),
        title,
        content,
        tags: tags || [],
        pinned: false,
        favorite: false,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      dispatch({ type: "NOTE_ADD", note });
      toast("Note created!");
    },
    [toast],
  );

  const updateNote = useCallback(
    (note) => {
      dispatch({ type: "NOTE_UPDATE", note: { ...note, updatedAt: Date.now() } });
      toast("Note saved.");
    },
    [toast],
  );

  const deleteNote = useCallback(
    (id) => {
      dispatch({ type: "NOTE_DELETE", id });
      toast("Note deleted.", "danger");
    },
    [toast],
  );

  const togglePin = useCallback((note) => {
    dispatch({
      type: "NOTE_UPDATE",
      note: { ...note, pinned: !note.pinned, updatedAt: Date.now() },
    });
  }, []);

  const toggleFav = useCallback((note) => {
    dispatch({
      type: "NOTE_UPDATE",
      note: { ...note, favorite: !note.favorite, updatedAt: Date.now() },
    });
  }, []);

  const updateProfile = useCallback(
    (data) => {
      const updated = { ...state.profile.data, ...data };
      dispatch({ type: "PROFILE_UPDATE", data: updated });

      if (updated.id === DEMO_USER.id) {
        saveDemoUser(updated);
      } else {
        const savedUsers = getStoredUsers();
        const idx = savedUsers.findIndex((u) => u.id === updated.id);
        if (idx >= 0) {
          savedUsers[idx] = updated;
          saveStoredUsers(savedUsers);
        }
      }
      toast("Profile updated!");
    },
    [state.profile.data, toast],
  );

  const changePassword = useCallback(
    async (currentPassword, nextPassword) => {
      const currentUser = state.auth.user;

      if (!currentUser) {
        dispatch({ type: "AUTH_ERROR", error: "You need to sign in again." });
        return { ok: false };
      }

      dispatch({ type: "AUTH_LOADING" });
      await new Promise((resolve) => {
        setTimeout(resolve, 800);
      });

      if (currentUser.password !== currentPassword) {
        dispatch({ type: "AUTH_ERROR", error: "Current password is incorrect." });
        return { ok: false };
      }

      const updatedUser = { ...currentUser, password: nextPassword };
      dispatch({
        type: "AUTH_SUCCESS",
        user: updatedUser,
        token: state.auth.token,
      });

      if (updatedUser.id === DEMO_USER.id) {
        saveDemoUser(updatedUser);
      } else {
        const savedUsers = getStoredUsers();
        const idx = savedUsers.findIndex((u) => u.id === updatedUser.id);
        if (idx >= 0) {
          savedUsers[idx] = updatedUser;
          saveStoredUsers(savedUsers);
        }
      }

      toast("Password changed successfully.");
      return { ok: true };
    },
    [state.auth.token, state.auth.user, toast],
  );

  const clearAuthError = useCallback(() => {
    dispatch({ type: "AUTH_CLEAR_ERROR" });
  }, []);

  const value = {
    state,
    dispatch,
    route,
    setRoute,
    login,
    signup,
    forgotPassword,
    logout,
    addNote,
    updateNote,
    deleteNote,
    togglePin,
    toggleFav,
    updateProfile,
    changePassword,
    clearAuthError,
    toast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
