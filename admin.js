// ==========================================
// admin.js — Логика для AnCity
// ==========================================

// Список всех доступных ролей
const ALL_ROLES = [
  "Житель", 
  "Стажёр", 
  "Билдер", 
  "Дизайнер", 
  "Полиция", 
  "Поставщик", 
  "Работник AnCity", 
  "Работник AnCity+", 
  "Модератор", 
  "Администрация"
];

// Функция изменения роли (вызывается из admin.html)
async function changeProf(id, oldProf) {
  const rolesText = ALL_ROLES.join("\n");
  const newProf = prompt("Выберите новую должность (скопируйте текст):\n\n" + rolesText, oldProf);
  
  if (newProf && newProf.trim() !== '') {
    // Проверяем, есть ли такая роль в списке
    if (!ALL_ROLES.includes(newProf.trim())) {
      alert("Ошибка: Такой должности нет в списке!\nДоступные варианты:\n" + rolesText);
      return;
    }

    const { error } = await supabaseClient.from('passports').update({ profession: newProf.trim() }).eq('id', id);
    if (error) {
      showError(error.message);
    } else {
      loadPassports(); // Обновляем список
    }
  }
}
