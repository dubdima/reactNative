import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@blog_posts';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editId, setEditId] = useState(null);

  // Загрузка постов при старте
  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      if (stored) {
        setPosts(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Ошибка загрузки:', error);
    }
  };

  const savePostsToStorage = async (newPosts) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newPosts));
    } catch (error) {
      console.error('Ошибка сохранения:', error);
    }
  };

  const addOrUpdatePost = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Ошибка', 'Заполните заголовок и текст');
      return;
    }

    let updatedPosts;
    if (editId !== null) {
      // Редактирование
      updatedPosts = posts.map((post) =>
        post.id === editId ? { ...post, title, content } : post
      );
      setEditId(null);
    } else {
      // Новый пост
      const newPost = {
        id: Date.now().toString(),
        title,
        content,
        date: new Date().toLocaleString(),
      };
      updatedPosts = [newPost, ...posts];
    }

    setPosts(updatedPosts);
    savePostsToStorage(updatedPosts);
    setTitle('');
    setContent('');
  };

  const deletePost = (id) => {
    Alert.alert('Удалить запись?', '', [
      { text: 'Отмена', style: 'cancel' },
      {
        text: 'Удалить',
        style: 'destructive',
        onPress: () => {
          const updated = posts.filter((post) => post.id !== id);
          setPosts(updated);
          savePostsToStorage(updated);
          if (editId === id) {
            setEditId(null);
            setTitle('');
            setContent('');
          }
        },
      },
    ]);
  };

  const startEdit = (post) => {
    setEditId(post.id);
    setTitle(post.title);
    setContent(post.content);
  };

  const cancelEdit = () => {
    setEditId(null);
    setTitle('');
    setContent('');
  };

  const renderPost = ({ item }) => (
    <View style={styles.postCard}>
      <Text style={styles.postTitle}>{item.title}</Text>
      <Text style={styles.postDate}>{item.date}</Text>
      <Text style={styles.postContent}>{item.content}</Text>
      <View style={styles.postActions}>
        <TouchableOpacity onPress={() => startEdit(item)} style={styles.editBtn}>
          <Text style={styles.btnText}> Редактировать</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => deletePost(item.id)} style={styles.deleteBtn}>
          <Text style={styles.btnText}> Удалить</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Text style={styles.header}> Мой дневник</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Заголовок"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Текст записи..."
          value={content}
          onChangeText={setContent}
          multiline
        />
        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.saveBtn} onPress={addOrUpdatePost}>
            <Text style={styles.saveBtnText}>
              {editId ? ' Сохранить' : ' Добавить'}
            </Text>
          </TouchableOpacity>
          {editId && (
            <TouchableOpacity style={styles.cancelBtn} onPress={cancelEdit}>
              <Text style={styles.cancelBtnText}>Отмена</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderPost}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Пока нет записей. Напишите первую 
          </Text>
        }
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: Platform.OS === 'ios' ? 50 : 30,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 12,
    color: '#2c3e50',
  },
  inputContainer: {
    backgroundColor: '#fff',
    padding: 16,
    marginHorizontal: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
    backgroundColor: '#fafafa',
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  saveBtn: {
    flex: 1,
    backgroundColor: '#db6934',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#e74c3c',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelBtnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  postCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  postTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4,
  },
  postDate: {
    fontSize: 12,
    color: '#7f8c8d',
    marginBottom: 8,
  },
  postContent: {
    fontSize: 14,
    color: '#34495e',
    marginBottom: 12,
  },
  postActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
  editBtn: {
    backgroundColor: '#f39c12',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  deleteBtn: {
    backgroundColor: '#e74c3c',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  btnText: {
    color: '#fff',
    fontWeight: '500',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#95a5a6',
    fontSize: 16,
  },
});