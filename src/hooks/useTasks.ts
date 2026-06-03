import { useEffect, useState } from "react";
import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

import { db } from "../services/firebaseConfig";
import { useAuth } from "./useAuth";
import type { Task } from "../types/task.types";

export function useTasks() {
  const { currentUser } = useAuth();

  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!currentUser) {
      setTasks([]);
      setLoading(false);
      return;
    }

    const tasksQuery = query(
      collection(db, "tasks"),
      where("userId", "==", currentUser.uid)
    );

    const unsubscribe = onSnapshot(
      tasksQuery,
      (snapshot) => {
        const tasksData: Task[] = snapshot.docs.map((docSnapshot) => ({
          id: docSnapshot.id,
          ...(docSnapshot.data() as Omit<Task, "id">),
        }));

        setTasks(tasksData);
        setLoading(false);
      },
      (error) => {
        setError(error.message);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, [currentUser]);

  const addTask = async (
    title: string,
    description: string
  ) => {
    if (!currentUser) return;

    await addDoc(collection(db, "tasks"), {
      title,
      description,
      completed: false,
      userId: currentUser.uid,
      createdAt: new Date(),
    });
  };

  const toggleTaskStatus = async (
    taskId: string,
    currentStatus: boolean
  ) => {
    const taskRef = doc(db, "tasks", taskId);

    await updateDoc(taskRef, {
      completed: !currentStatus,
    });
  };

  const deleteTask = async (
    taskId: string
  ) => {
    const taskRef = doc(db, "tasks", taskId);

    await deleteDoc(taskRef);
  };

  return {
    tasks,
    loading,
    error,
    addTask,
    toggleTaskStatus,
    deleteTask,
  };
}