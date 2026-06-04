import { render, screen } from "@testing-library/react";

import TaskList from "../components/TaskList";

describe("TaskList", () => {
  test("muestra mensaje de carga", () => {
    render(
      <TaskList
        tasks={[]}
        loading={true}
        toggleTaskStatus={vi.fn()}
        deleteTask={vi.fn()}
      />
    );

    expect(
      screen.getByText(
        /cargando tus tareas/i
      )
    ).toBeInTheDocument();
  });

  test("muestra mensaje cuando no existen tareas", () => {
    render(
      <TaskList
        tasks={[]}
        loading={false}
        toggleTaskStatus={vi.fn()}
        deleteTask={vi.fn()}
      />
    );

    expect(
      screen.getByText(
        /no tienes tareas/i
      )
    ).toBeInTheDocument();
  });

  test("renderiza tareas existentes", () => {
    render(
      <TaskList
        tasks={[
          {
            id: "1",
            title: "Tarea prueba",
            description: "Descripción",
            completed: false,
            userId: "123",
            createdAt: new Date(),
          },
        ]}
        loading={false}
        toggleTaskStatus={vi.fn()}
        deleteTask={vi.fn()}
      />
    );

    expect(
      screen.getByRole("heading", {
        level: 3,
      })
    ).toHaveTextContent(
      "Tarea prueba"
    );

    expect(
      screen.getByText(
        /descripción/i
      )
    ).toBeInTheDocument();
  });
});