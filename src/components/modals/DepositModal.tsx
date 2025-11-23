import { useState } from 'react';
import { Plus, CreditCard, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { financeAPI } from '../../utils/api';

interface DepositModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function DepositModal({ open, onClose, onSuccess }: DepositModalProps) {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const quickAmounts = [10000, 50000, 100000, 500000];

  const handleDeposit = async () => {
    const numAmount = parseInt(amount);
    if (!numAmount || numAmount <= 0) {
      setError('Введите корректную сумму');
      return;
    }

    try {
      setLoading(true);
      setError('');
      await financeAPI.deposit(numAmount);
      onSuccess();
      onClose();
      setAmount('');
    } catch (err: any) {
      setError(err.message || 'Ошибка пополнения');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2" style={{ color: '#0043BF' }}>
            <Plus className="w-5 h-5" />
            Пополнение вклада
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 pt-4">
          <div>
            <Label htmlFor="amount">Сумма пополнения</Label>
            <div className="relative mt-2">
              <Input
                id="amount"
                type="number"
                placeholder="0"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="text-xl h-14 pr-12"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">₽</span>
            </div>
          </div>

          <div>
            <p className="text-sm text-gray-600 mb-2">Быстрая сумма:</p>
            <div className="grid grid-cols-2 gap-2">
              {quickAmounts.map((quickAmount) => (
                <Button
                  key={quickAmount}
                  variant="outline"
                  onClick={() => setAmount(quickAmount.toString())}
                  style={{ borderColor: '#42D2FF', color: '#0043BF' }}
                >
                  {quickAmount.toLocaleString('ru-RU')} ₽
                </Button>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-lg" style={{ background: '#42D2FF15' }}>
            <div className="flex items-center gap-2 mb-2">
              <CreditCard className="w-4 h-4" style={{ color: '#42D2FF' }} />
              <p className="text-sm" style={{ color: '#0043BF' }}>Привязанная карта</p>
            </div>
            <p className="text-sm text-gray-600">•••• •••• •••• 4521</p>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={loading}
            >
              Отмена
            </Button>
            <Button
              onClick={handleDeposit}
              className="flex-1 text-white"
              style={{ background: '#0043BF' }}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                  Загрузка...
                </>
              ) : (
                <>
                  <Plus className="mr-2 w-4 h-4" />
                  Пополнить
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
