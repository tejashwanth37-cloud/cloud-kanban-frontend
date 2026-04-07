function enableDrag(task) {
  task.draggable = true;
  task.addEventListener('dragstart', e => {
    e.dataTransfer.setData('text', task.id);
  });
}

function addTask() {
  const input = document.getElementById('newTask');
  if (input.value.trim() === '') return;
  const id = 'task-' + Date.now();
  const task = document.createElement('div');
  task.id = id;
  task.className = 'task';
  task.textContent = input.value;
  enableDrag(task);
  document.getElementById('todo').appendChild(task);
  input.value = '';

  // Call backend API to save task
  fetch('http://your-ec2-backend/add', {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({taskId: id, text: task.textContent, status: 'todo'})
  });
}

document.querySelectorAll('.column').forEach(col => {
  col.addEventListener('dragover', e => e.preventDefault());
  col.addEventListener('drop', e => {
    const id = e.dataTransfer.getData('text');
    col.appendChild(document.getElementById(id));
    fetch('http://your-ec2-backend/update', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({taskId: id, status: col.id})
    });
  });
});

// Example starter tasks
['Learn AWS EC2','Build a VPC','Set up Vercel'].forEach((text,i)=>{
  const task = document.createElement('div');
  task.id = 'task'+i;
  task.className = 'task';
  task.textContent = text;
  enableDrag(task);
  document.getElementById(i===0?'todo':i===1?'inprogress':'done').appendChild(task);
});
