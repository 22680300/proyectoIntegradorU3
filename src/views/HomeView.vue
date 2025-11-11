<template>
  <div class="home">
    <v-text-field 
      v-model="nuevoTituloTarea"
      @keyup.enter="guardarTarea"
      class="pa-3"
      outlined
      :label="tareaEditando ? 'Editando tarea...' : 'Nueva tarea'"
      :append-icon="tareaEditando ? 'mdi-check' : 'mdi-plus'"
      @click:append="guardarTarea"
      hide-details
      clearable 
    ></v-text-field>
    
    <v-list flat>
      <div v-for="tarea in tareas" :key="tarea.id">
        <v-list-item
          @click="TareaHecho(tarea)"
          :class="{'blue lighten-5': tarea.hecho}"
        >
          <template v-slot>
            <v-list-item-action>
              <v-checkbox
                :input-value="tarea.hecho"
                color="primary"
              ></v-checkbox>
            </v-list-item-action>
            
            <v-list-item-content>
              <v-list-item-title
                :class="{'text-decoration-line-through': tarea.hecho}"
              >{{ tarea.titulo }}</v-list-item-title>
            </v-list-item-content>

            <!-- Botón de editar -->
            <v-list-item-action>
              <v-btn
                icon
                @click.stop="editarTarea(tarea)"
                color="amber"
              >
                <v-icon>mdi-pencil</v-icon>
              </v-btn>
            </v-list-item-action>

            <!-- Botón eliminar -->
            <v-list-item-action>
              <v-btn
                icon
                @click.stop="BorrarTarea(tarea.id)"
                color="red lighten-1"
              >
                <v-icon>mdi-delete</v-icon>
              </v-btn>
            </v-list-item-action>
          </template>
        </v-list-item>
      </div>
    </v-list>
  </div>
</template>

<script>
import { db } from '@/plugins/firebase'
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp
} from "firebase/firestore";

export default {
  name: 'Home',
  data() {
    return {
      nuevoTituloTarea: '',
      tareaEditando: null,
      tareas: []
    }
  },
  mounted() {
    this.cargarTareas();
  },
  methods: {
    // --- 🔹 Leer todas las tareas en tiempo real ---
    cargarTareas() {
      const q = query(collection(db, "tareas"), orderBy("fecha", "desc"));
      onSnapshot(q, (querySnapshot) => {
        this.tareas = [];
        querySnapshot.forEach((doc) => {
          this.tareas.push({ id: doc.id, ...doc.data() });
        });
      });
    },

    // --- 🔹 Crear o actualizar tarea ---
    async guardarTarea() {
      if (this.nuevoTituloTarea.trim() === '') return;

      try {
        if (this.tareaEditando) {
          // Actualizar tarea existente
          const tareaRef = doc(db, "tareas", this.tareaEditando.id);
          await updateDoc(tareaRef, {
            titulo: this.nuevoTituloTarea
          });
          this.tareaEditando = null;
        } else {
          // Agregar nueva tarea
          await addDoc(collection(db, "tareas"), {
            titulo: this.nuevoTituloTarea,
            hecho: false,
            fecha: serverTimestamp()
          });
        }
        this.nuevoTituloTarea = '';
      } catch (error) {
        console.error("Error al guardar tarea:", error);
      }
    },

    // --- 🔹 Marcar como hecho / no hecho ---
    async TareaHecho(tarea) {
      try {
        const tareaRef = doc(db, "tareas", tarea.id);
        await updateDoc(tareaRef, { hecho: !tarea.hecho });
      } catch (error) {
        console.error("Error al actualizar tarea:", error);
      }
    },

    // --- 🔹 Editar tarea ---
    editarTarea(tarea) {
      this.tareaEditando = tarea;
      this.nuevoTituloTarea = tarea.titulo;
    },

    // --- 🔹 Eliminar tarea ---
    async BorrarTarea(id) {
      if (confirm("¿Deseas eliminar el registro?")) {
        try {
          await deleteDoc(doc(db, "tareas", id));
        } catch (error) {
          console.error("Error al eliminar tarea:", error);
        }
      }
    }
  }
}
</script>
