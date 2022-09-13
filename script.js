const buttonCrialista = document.querySelector('#criar-tarefa');
const inputLista = document.querySelector('#texto-tarefa');
const listOrdened = document.querySelector('#lista-tarefas');
const buttonApagalists = document.querySelector('#apaga-tudo');
const buttonRemoveFinalizados = document.querySelector('#remover-finalizados');
const buttonSalvarLista = document.querySelector('#salvar-tarefas');
const buttonAbove = document.querySelector('#mover-cima');
const buttonBelow = document.querySelector('#mover-baixo');
const buttonApagaSelecionado = document.querySelector('#remover-selecionado');

function listSelected(e) {
  if (document.querySelector('.selected') !== null) {
    document.querySelector('.selected').classList.remove('selected');
  }
  e.target.classList.add('selected');
}

function listDone(e) {
  if (window.getComputedStyle(e.target).textDecorationLine === 'none') {
    e.target.style.textDecoration = 'line-through solid black';
    e.target.classList.add('completed');
  } else {
    e.target.style.textDecorationLine = 'none';
    e.target.classList.remove('completed');
  }
}

buttonCrialista.addEventListener('click', () => {
  if (inputLista.value !== '') {
    const tagLi = document.createElement('li');
    tagLi.innerText = inputLista.value;
    tagLi.addEventListener('click', listSelected);
    tagLi.addEventListener('dblclick', listDone);
    listOrdened.appendChild(tagLi);
    inputLista.value = '';
  }
});

buttonApagalists.addEventListener('click', () => {
  const li = document.querySelectorAll('li');
  li.forEach((i) => {
    i.remove();
  });
});

buttonApagaSelecionado.addEventListener('click', () => {
  if (document.querySelector('.selected') !== null) {
    document.querySelector('.selected').remove();
  }
});

buttonAbove.addEventListener('click', () => {
  const liSelected = document.querySelector('.selected');
  if (liSelected !== null && liSelected.previousSibling !== null) {
    const previous = liSelected.previousSibling.innerText;
    liSelected.previousSibling.innerText = liSelected.innerText;
    liSelected.innerText = previous;
    liSelected.previousSibling.classList.add('selected');
    liSelected.classList.remove('selected');
  }
});

buttonBelow.addEventListener('click', () => {
  const liSelected = document.querySelector('.selected');
  if (liSelected !== null && liSelected.nextSibling !== null) {
    const previous = liSelected.nextSibling.innerText;
    liSelected.nextSibling.innerText = liSelected.innerText;
    liSelected.innerText = previous;
    liSelected.nextSibling.classList.add('selected');
    liSelected.classList.remove('selected');
  }
});

buttonRemoveFinalizados.addEventListener('click', () => {
  const li = document.querySelectorAll('.completed');
  li.forEach((i) => {
    i.remove();
  });
});

buttonSalvarLista.addEventListener('click', () => {
  const listaDeTarefas = document.querySelectorAll('li');
  const obj = {};
  const array = [];
  const listCompleted = [];
  listaDeTarefas.forEach((li) => {
    array.push(li.innerText);
    const completed = window.getComputedStyle(li).textDecoration;
    listCompleted.push(completed);
  });
  obj.tarefas = array;
  obj.status = listCompleted;
  localStorage.setItem('listaDeTarefas', JSON.stringify(obj));
});

function addEventAndClass(tag, status) {
  tag.addEventListener('click', listSelected);
  tag.addEventListener('dblclick', listDone);
  if (status === 'line-through solid rgb(0, 0, 0)') {
    tag.classList.add('completed');
  }
  return tag;
}

function iniciarListaDeTarefas() {
  if (localStorage.getItem('listaDeTarefas') === null) {
    localStorage.setItem('listaDeTarefas', JSON.stringify([]));
  } else {
    const obj = JSON.parse(localStorage.getItem('listaDeTarefas'));
    const listTarefas = obj.tarefas;
    const statusLi = obj.status;
    for (let i = 0; i < listTarefas.length; i += 1) {
      const tagLi = document.createElement('li');
      tagLi.innerText = listTarefas[i];
      tagLi.style.textDecoration = statusLi[i];
      addEventAndClass(tagLi, statusLi[i]);
      listOrdened.appendChild(tagLi);
    }
  }
}

window.onload = () => {
  iniciarListaDeTarefas();
};
