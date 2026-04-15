import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity, addItem } from './features/cartSlice';

import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Button, TextField, Typography
} from '@mui/material';

function App() {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  // Dummy data (only first time)
  useEffect(() => {
    if (cart.length === 0) {
      dispatch(addItem({ id: 1, name: "Smartphone", price: 299.99, quantity: 1 }));
      dispatch(addItem({ id: 2, name: "Tablet", price: 449.99, quantity: 2 }));
      dispatch(addItem({ id: 3, name: "Smartwatch", price: 199.99, quantity: 1 }));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const total = cart.reduce((sum, item) =>
    sum + item.price * item.quantity, 0
  );

  return (
    <div style={{ padding: "30px" }}>
      <Typography variant="h4" align="center" gutterBottom>
        Cart
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>Product</b></TableCell>
              <TableCell><b>Price</b></TableCell>
              <TableCell><b>Quantity</b></TableCell>
              <TableCell><b>Actions</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {cart.map(item => (
              <TableRow key={item.id}>
                <TableCell>{item.name}</TableCell>
                <TableCell>${item.price}</TableCell>

                <TableCell>
                  <TextField
                    type="number"
                    value={item.quantity}
                    size="small"
                    onChange={(e) =>
                      dispatch(updateQuantity({
                        id: item.id,
                        quantity: Number(e.target.value)
                      }))
                    }
                    style={{ width: "80px" }}
                  />
                </TableCell>

                <TableCell>
                  <Button
                    variant="contained"
                    color="error"
                    onClick={() => dispatch(removeItem(item.id))}
                  >
                    Remove
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Typography variant="h5" align="right" style={{ marginTop: "20px" }}>
        Total: ${total.toFixed(2)}
      </Typography>
    </div>
  );
}

export default App;