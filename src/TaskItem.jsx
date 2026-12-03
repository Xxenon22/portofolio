function TaskItem({tugas, onHapus}) {
    return (
        <li style={{ marginBottom: '8px'}}>
            {tugas} 
            <button onClick={onHapus} style={{color: 'red', cursor: 'pointer'}}>Hapus</button>
        </li>
    )
}

export default TaskItem;