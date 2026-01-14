export default function TaskFilter({filter, setFilter}) {
    return(
        <div style={{ margin: "10px 0" }}>
            <label htmlFor="taskFilter" style={{ marginRight: "5px" }}>
                Filtra per stato:
            </label>
            <select
                id="taskFilter"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
            >
                <option value="all">Tutti</option>
                <option value="completed">Completati</option>
                <option value="todo">Da fare</option>
            </select>
        </div>
    );
}