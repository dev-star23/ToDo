import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// Query: Get all todos ordered by creation date
export const getAll = query({
  handler: async (ctx) => {
    return await ctx.db
      .query("todos")
      .withIndex("by_created")
      .order("desc")
      .collect();
  },
});

// Mutation: Create a new todo
export const create = mutation({
  args: {
    text: v.string(),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const existingTodos = await ctx.db
      .query("todos")
      .withIndex("by_order")
      .collect();
    
    const maxOrder = existingTodos.reduce((max, todo) => {
      return Math.max(max, todo.order || 0);
    }, 0);

    const todoId = await ctx.db.insert("todos", {
      text: args.text,
      completed: false,
      createdAt: now,
      order: maxOrder + 1,
    });

    return todoId;
  },
});

// Mutation: Toggle todo completion status
export const toggle = mutation({
  args: {
    id: v.id("todos"),
    completed: v.boolean(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      completed: args.completed,
    });
  },
});

// Mutation: Delete a todo
export const remove = mutation({
  args: {
    id: v.id("todos"),
  },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

// Mutation: Clear all completed todos
export const clearCompleted = mutation({
  handler: async (ctx) => {
    const completedTodos = await ctx.db
      .query("todos")
      .filter((q) => q.eq(q.field("completed"), true))
      .collect();
    
    for (const todo of completedTodos) {
      await ctx.db.delete(todo._id);
    }
  },
});

// Mutation: Reorder todos
export const reorder = mutation({
  args: {
    todoIds: v.array(v.id("todos")),
  },
  handler: async (ctx, args) => {
    // Update order for each todo based on its position in the array
    for (let i = 0; i < args.todoIds.length; i++) {
      await ctx.db.patch(args.todoIds[i], {
        order: i + 1,
      });
    }
  },
});

// Mutation: Update todo text
export const updateText = mutation({
  args: {
    id: v.id("todos"),
    text: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      text: args.text,
    });
  },
});

