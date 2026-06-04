import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import TaskForm from "../components/TaskForm";

describe("TaskForm", () => {
  test("renderiza los campos y el botón", () => {
    render(
      <TaskForm
        addTask={vi.fn()}
      />
    );

    expect(
      screen.getByPlaceholderText("Título")
    ).toBeInTheDocument();

    expect(
      screen.getByPlaceholderText(
        "Descripción de la tarea"
      )
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", {
        name: /agregar tarea/i,
      })
    ).toBeInTheDocument();
  });

  test("ejecuta addTask cuando el formulario es válido", async () => {
    const user = userEvent.setup();

    const addTaskMock = vi.fn();

    render(
      <TaskForm
        addTask={addTaskMock}
      />
    );

    await user.type(
      screen.getByPlaceholderText(
        "Título"
      ),
      "Estudiar React"
    );

    await user.type(
      screen.getByPlaceholderText(
        "Descripción de la tarea"
      ),
      "Repasar hooks"
    );

    await user.click(
      screen.getByRole("button", {
        name: /agregar tarea/i,
      })
    );

    expect(
      addTaskMock
    ).toHaveBeenCalledWith(
      "Estudiar React",
      "Repasar hooks"
    );
  });

  test("no ejecuta addTask si el título está vacío", async () => {
    const user = userEvent.setup();

    const addTaskMock = vi.fn();

    render(
      <TaskForm
        addTask={addTaskMock}
      />
    );

    await user.click(
      screen.getByRole("button", {
        name: /agregar tarea/i,
      })
    );

    expect(
      addTaskMock
    ).not.toHaveBeenCalled();
  });
});